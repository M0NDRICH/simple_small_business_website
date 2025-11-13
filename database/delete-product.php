<?php
header("Content-Type: application/json");
$mysqli = require __DIR__ . "/product_db.php";

$id = $_POST['id'] ?? null;

if (!$id)
{
    echo json_encode(["success" => false, "message" => "Missing ID"]);
    exit;
}

$sql = "DELETE FROM products WHERE id = ?";
$stmt = $mysqli->prepare($sql);
$stmt->bind_param("i", $id);

if ($stmt->execute())
{
    echo json_encode(["success" => true, "message" => "Product deleted"]);
} else {
    echo json_encode(["success" => false, "message" => "Error deleting"]);
}