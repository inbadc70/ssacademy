<?php
// SS Academy – enquiry form handler
header('Content-Type: application/json; charset=utf-8');

$to = 'ssacademy.coaching@gmail.com';

function respond($ok, $msg) { echo json_encode(['success' => $ok, 'message' => $msg]); exit; }
function clean($v) { return trim(strip_tags(str_replace(["\r", "\n"], ' ', (string)$v))); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(false, 'Invalid request.');
if (!empty($_POST['website'])) respond(true, 'Thank you!'); // honeypot (bots)

$name    = clean($_POST['name'] ?? '');
$phone   = clean($_POST['phone'] ?? '');
$email   = clean($_POST['email'] ?? '');
$class   = clean($_POST['class'] ?? '');
$message = trim(strip_tags($_POST['message'] ?? ''));

if ($name === '' || $class === '' || !preg_match('/^[0-9+\- ]{10,15}$/', $phone))
    respond(false, 'Please fill all required fields correctly.');
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL))
    respond(false, 'Please enter a valid email address.');

$subject = "New Enquiry from $name - SS Academy";
$body = "Name: $name\nPhone: $phone\nEmail: " . ($email ?: 'N/A') . "\nClass: $class\n\nMessage:\n" . ($message ?: 'N/A') . "\n";
$headers  = "From: SS Academy Website <no-reply@" . ($_SERVER['SERVER_NAME'] ?? 'localhost') . ">\r\n";
if ($email !== '') $headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// Optional: also save to a log file (keep this folder protected)
// file_put_contents(__DIR__ . '/enquiries.log', date('c') . " | $name | $phone | $class\n", FILE_APPEND | LOCK_EX);

if (mail($to, $subject, $body, $headers))
    respond(true, 'Thank you! We will contact you shortly.');
respond(false, 'Could not send your enquiry. Please call 6374168950.');
