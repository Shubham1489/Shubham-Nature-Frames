<?php
/**
 * SHUBHAM NATURE FRAMES — contact.php
 * PHP mail handler for the contact form.
 *
 * SETUP INSTRUCTIONS:
 * 1. Replace TO_EMAIL with your actual email address.
 * 2. If your host supports PHPMailer/SMTP, swap the mail() call
 *    with a PHPMailer instance for better deliverability.
 * 3. Ensure this file is in the root of your domain (same folder as index.html).
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// ── CONFIG ─────────────────────────────────────────────
define('TO_EMAIL',    'hello@shubhamnatureframes.com'); // ← change this
define('FROM_EMAIL',  'noreply@shubhamnatureframes.com');
define('SITE_NAME',   'Shubham Nature Frames');

// ── Only accept POST ────────────────────────────────────
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

// ── Honeypot / spam check ───────────────────────────────
if (!empty($_POST['website'])) {
    // Honeypot field filled — silently succeed
    echo json_encode(['ok' => true]);
    exit;
}

// ── Sanitise inputs ─────────────────────────────────────
function clean(string $s): string {
    return htmlspecialchars(strip_tags(trim($s)), ENT_QUOTES, 'UTF-8');
}

$first   = clean($_POST['first_name']  ?? '');
$last    = clean($_POST['last_name']   ?? '');
$email   = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$subject = clean($_POST['subject']     ?? 'General Enquiry');
$message = clean($_POST['message']     ?? '');

// ── Validation ──────────────────────────────────────────
$errors = [];
if (empty($first))                        $errors[] = 'First name is required.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Valid email is required.';
if (strlen($message) < 10)               $errors[] = 'Message is too short.';

if ($errors) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'errors' => $errors]);
    exit;
}

// ── Build email ─────────────────────────────────────────
$name        = trim("$first $last");
$to          = TO_EMAIL;
$mailSubject = "[SNF] New message from $name — $subject";
$body        = <<<EOT
New contact form submission from Shubham Nature Frames.

Name:    $name
Email:   $email
Subject: $subject

Message:
--------
$message

---
Submitted: {$_SERVER['REMOTE_ADDR']} at {$_SERVER['REQUEST_TIME']}
EOT;

$headers  = "From: " . FROM_EMAIL . "\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// ── Send ────────────────────────────────────────────────
if (mail($to, $mailSubject, $body, $headers)) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Mail could not be sent. Please try again.']);
}
