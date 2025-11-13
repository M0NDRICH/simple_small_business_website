<?php
header("Content-Type: application/json");
$mysqli = require __DIR__ . "/product_db.php";

$id    = $_POST['id'] ?? null;
$name  = $_POST['name'] ?? null;
$price = $_POST['price'] ?? null;

if (!$id || !$name || !$price)
{
    echo json_encode(["success" => false, "message" => "Missing Fields"]);
    exit;
}

$sql = "UPDATE products SET name = ?, price = ? WHERE id = ?";
$stmt = $mysqli->prepare($sql);
$stmt->bind_param("sdi", $name, $price, $id);

if ($stmt->execute())
{
    echo json_encode(["success" => true, "message" => "Product updated"]);
} else {
    echo json_encode(["success" => false, "message" => "Error updating"]);
}