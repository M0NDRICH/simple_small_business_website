<?php
header("Content-Type: application/json");
$mysqli = require __DIR__ . "/product_db.php";

$sql = "SELECT id, name, price, image_path FROM products";
$result = $mysqli->query($sql);

$products = [];

while ($row = $result->fetch_assoc())
{
    $products[] = $row;
}

echo json_encode($products);