<?php
session_start();

if (isset($_SESSION["user_id"]))
{
    $mysqli = require __DIR__ . "/../database/database.php";

    $sql = "SELECT * FROM admin
            WHERE id = {$_SESSION["user_id"]} ";

    $result = $mysqli->query($sql);

    $user = $result->fetch_assoc();

}

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Add new product</title>
    <link rel="stylesheet" href="../styles/add-new-product.css" />
</head>
<body>
    <?php if (isset($user)): ?>
        <div class="container">
            <h1>Add New Product</h1>
            <form id="productForm" action="process-adding-product.php" method="post" enctype="multipart/form-data">
                <div>
                    <label for="name">Product Name</label>
                    <input type="text" id="name" name="name">
                </div>

                <div>
                    <label for="price">Price</label>
                    <input type="number" id="price" step="0.01" name="price">
                </div>

                <div>
                    <label for="image">Image</label>
                    <input type="file" name="image" accept="image/*" required>
                </div>
                <button type="submit">Upload Product</button>
            </form>
        </div>
    <?php else: ?>
        <div class="container">
            <h1>Unauthorized Access!</h1>
            <p><a href="../index.php">Back</a></p>
        </div>
    <?php endif;?>

    <script>
    document.getElementById('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form); // IMPORTANT: sends file

    try {
        const res = await fetch('../database/process-adding-product.php', {
        method: 'POST',
        body: formData
        });
        const text = await res.text();
        alert("Successfully added!");
    } catch (err) {
        alert('Network error: ' + err.message);
    }
    });
    </script>
</body>
</html>