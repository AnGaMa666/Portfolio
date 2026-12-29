<?php
declare(strict_types=1);

// Same-origin endpoint for the portfolio. No session, database or automatic replies.
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function finishContact(int $status): void
{
    http_response_code($status);
    echo json_encode(['accepted' => $status === 200]);
    exit;
}

// Keep at most 40 pseudonymous timestamps outside the web root. The next valid
// submission prunes the rolling window. Never write messages or addresses here.
function reserveContactSlot(string $ip): bool
{
    $directory = sys_get_temp_dir() . '/portfolio-contact-' . hash('sha256', __FILE__);
    $oldMask = umask(0077);
    try {
        if ((!is_dir($directory) && !@mkdir($directory, 0700) && !is_dir($directory)) || is_link($directory)) {
            throw new RuntimeException();
        }
        $file = fopen($directory . '/window.json', 'c+');
    } finally {
        umask($oldMask);
    }
    if (!$file || !flock($file, LOCK_EX)) {
        throw new RuntimeException();
    }

    try {
        $now = time();
        $raw = stream_get_contents($file);
        $state = $raw === '' ? [] : json_decode($raw, true, 6, JSON_THROW_ON_ERROR);
        $entries = array_values(array_filter($state['entries'] ?? [], static fn($e) => $e[0] > $now - 900));
        $salt = $entries ? $state['salt'] : bin2hex(random_bytes(24));
        $tag = hash_hmac('sha256', $ip, $salt);
        if (count($entries) >= 40 || count(array_keys(array_column($entries, 1), $tag, true)) >= 3) {
            return false;
        }
        $entries[] = [$now, $tag];
        $json = json_encode(['salt' => $salt, 'entries' => $entries], JSON_THROW_ON_ERROR);
        if (!rewind($file) || !ftruncate($file, 0) || fwrite($file, $json) !== strlen($json) || !fflush($file)) {
            throw new RuntimeException();
        }
        return true;
    } finally {
        fclose($file);
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    finishContact(405);
}
if (($_SERVER['HTTP_ORIGIN'] ?? '') !== 'https://byangama.de') {
    finishContact(403);
}
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
    finishContact(415);
}

$raw = file_get_contents('php://input', false, null, 0, 20001);
if ($raw === false || strlen($raw) > 20000) {
    finishContact(413);
}
$data = json_decode($raw, true, 3);
$fields = ['email', 'topic', 'message', 'website'];
if (!is_array($data) || count($data) !== count($fields)) {
    finishContact(400);
}
foreach ($fields as $field) {
    if (!is_string($data[$field] ?? null)) {
        finishContact(400);
    }
}

$topics = [
    'allgemein' => 'Allgemein',
    'smmc' => 'SMMC-Support',
    'datenschutz' => 'Datenschutz',
    'loeschung' => 'Datenloeschung',
];
$email = $data['email'];
$topic = $topics[$data['topic']] ?? null;
$message = trim(str_replace(["\r\n", "\r"], "\n", $data['message']));
if (!$topic || $data['website'] !== '' || strlen($email) > 254
    || preg_match('/[\x00-\x20\x7f]/', $email) || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || !preg_match('/\S/u', $message) || preg_match('/[\x00-\x08\x0B-\x1F\x7F]/', $message)
    || preg_match_all('/./us', $message) > 3000) {
    finishContact(422);
}

try {
    if (!reserveContactSlot($_SERVER['REMOTE_ADDR'] ?? 'unknown')) {
        header('Retry-After: 900');
        finishContact(429);
    }
    // STRATO sends from the site's domain. Only the validated reply address
    // comes from the visitor. Recipient and subject options are fixed.
    $body = "Kontakt über byangama.de\nAntwort an: $email\n\n$message";
    $accepted = mail(
        'angamavt@gmail.com',
        '[byangama.de] ' . $topic,
        chunk_split(base64_encode($body)),
        [
            'From' => 'AnGaMa <kontaktformular@byangama.de>',
            'Reply-To' => $email,
            'MIME-Version' => '1.0',
            'Content-Type' => 'text/plain; charset=UTF-8',
            'Content-Transfer-Encoding' => 'base64',
        ]
    );
    finishContact($accepted ? 200 : 503);
} catch (Throwable $failure) {
    finishContact(503);
}
