<?php
// Remain in the upload so older deployments lose their local mail handler.
http_response_code(410);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
echo '{"accepted":false}';
exit;
