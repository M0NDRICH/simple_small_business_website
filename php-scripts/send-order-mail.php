<?php
session_start();
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require '../vendor/autoload.php';

// Get JSON from JS fetch
$data = json_decode(file_get_contents("php://input"), true);
$cart = $data['cart'] ?? [];
$total = $data['total'] ?? 0;
$mobile_num = $data['mobile_number'] ?? 011;
$address = $data['address'] ??  "Earth";

// Get current user's email from session
$user_email = $_SESSION['user_email'] ?? 'default@email.com'; // Replace with your session key

// Create HTML body for products
$product_list = "<h3>Your Order Summary</h3>";
$product_list .= "<table border='1' cellspacing='0' cellpadding='6'>
                    <tr><th>Product</th><th>Price</th><th>Quantity</th><th>Total</th></tr>";
foreach ($cart as $item) {
    $product_list .= "<tr>
                        <td>{$item['s_name']}</td>
                        <td>₱{$item['s_price']}</td>
                        <td>{$item['s_qty']}</td>
                        <td>₱{$item['s_total']}</td>
                      </tr>";
}
$product_list .= "</table>";
$product_list .= "<h4>Total Price: ₱{$total}</h4>";
$product_list .= "<p>Mobile Number: {$mobile_num}</p>";
$product_list .= "<p>Address: {$address}</p>";

// Send email
$mail = new PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'richmondbatoto@gmail.com';
    $mail->Password = 'jtwe smkj cffv aoqd';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = 587;

    $mail->setFrom('richmondbatoto@gmail.com', 'Nirvana Bakeshop');
    $mail->addAddress($user_email);
    // $mail->addAddress('nirvanabakeshop@gmail.com', 'Nirvana Admin'); // Admin /Owner

    $mail->isHTML(true);
    $mail->Subject = 'Order Confirmation';
    $mail->Body = $product_list;
    $mail->AltBody = strip_tags($product_list);

    $mail->send();
    echo "Mail sent successfully!";
} catch (Exception $e) {
    echo "Mailer Error: {$mail->ErrorInfo}";
}
?>
