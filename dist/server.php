<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'dist/phpmailer/Exception.php';
require 'dist/phpmailer/PHPMailer.php';
require 'dist/phpmailer/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $nama = htmlspecialchars(trim($_POST['nama']));
    $email = htmlspecialchars(trim($_POST['email']));
    $pesan = htmlspecialchars(trim($_POST['pesan']));

    // VALIDASI FIELD
    if(empty($nama) || empty($email) || empty($pesan)) {
        http_response_code(400);
        echo "❌ Semua field harus diisi.";
        exit;
    }

    // VALIDASI EMAIL
    if(!filter_var($email, FILTER_VALIDATE_EMAIL)){
        http_response_code(400);
        echo "❌ Email tidak valid.";
        exit;
    }

    $mail = new PHPMailer(true);

    try {
        // KONFIGURASI SMTP
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com';
        $mail->SMTPAuth = true;
        $mail->Username = 'salmanadit02a3@gmail.com';  // <-- GANTI dengan email Gmail kamu
        $mail->Password = 'iqmc rkka ipeg chgz';        // <-- GANTI dengan App Password Gmail
        $mail->SMTPSecure = 'tls';
        $mail->Port = 587;

        // EMAIL PENGIRIM DAN PENERIMA
        $mail->setFrom('salmanadit02a3@gmail.com', 'RPLTech Website'); // harus sama dengan Gmail SMTP
        $mail->addAddress('salmanadit02a3@gmail.com', 'Admin');        // email penerima

        // ISI EMAIL
        $mail->isHTML(false);
        $mail->Subject = 'Pesan dari Website RPLTech';
        $mail->Body = "Nama: $nama\nEmail: $email\nPesan:\n$pesan";

        $mail->send();
        echo "✅ Pesan berhasil dikirim!";
    } catch (Exception $e) {
        http_response_code(500);
        echo "❌ Gagal mengirim pesan: {$mail->ErrorInfo}";
    }

} else {
    http_response_code(405);
    echo "❌ Akses tidak diperbolehkan.";
}
