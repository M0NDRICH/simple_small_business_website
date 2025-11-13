<?php

if (empty($_POST["name"]))
{
    die("Name is required");
}

if (empty($_POST["price"]))
{
    die("Price is required");
}

if (empty($_FILES["image"]))
{
    die("Image is required");
}

$mysqli = require __DIR__ . "/product_db.php";

$sql = "INSERT INTO products (name, price, image_path)
        VALUES (?, ?, ?)";

$stmt = $mysqli->stmt_init();

try {
    $stmt->prepare($sql);
}
catch (mysqli_sql_exception $e)
{
    die("SQL error: " . $mysqli->error);
}

// Ang Folder para sa mga product images
$targetDir = __DIR__ . "/../product-images/";

// Check kung nag exist ba ang folder or wala
if (! is_dir($targetDir))
{
    mkdir($targetDir, 0755, true);
}

$fileExtension = strtolower(pathinfo($_FILES["image"]["name"], PATHINFO_EXTENSION));

$newFileName = uniqid("img_", true) . "." . $fileExtension;

// absolute path (para sa pag balhin sa file)
$targetFilePath = $targetDir . $newFileName;

// $fileName = basename($_FILES["image"]["name"]);
// $targetFilePath = $targetDir . $fileName;


// Para sa file type validation pero para sa adding product mao ning image
$fileType = strtolower(pathinfo($targetFilePath, PATHINFO_EXTENSION));
$allowedTypes = ["jpg", "jpeg", "png", "gif"];

if (in_array($fileType, $allowedTypes))
{
    if (move_uploaded_file($_FILES["image"]["tmp_name"], $targetFilePath))
    {
        // Relative path or local file directory or path (E store sa databse)
        $dbFilePath = "./product-images/" . $newFileName;

        $stmt->bind_param("sds",
                        $_POST["name"],
                        $_POST["price"],
                        $dbFilePath);

        try
        {
            $stmt->execute();
            header("Location: add-product-success.html");
            exit;
        }
        catch (Exception $e)
        {
            die($mysqli->error . " " . $mysqli->errno);
        }
    } else {
        echo "Failed to upload the image file.";
    }
} else {
    echo "Only JPG, JPEG, PNG & GIF files are allowed.";
}