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
    <title>Sample Index</title>
    <link rel="stylesheet" href="../styles/product-catalog.css"/>
    <script src="../scripts/product-catalog.js" defer></script>
</head>
<body>
    <h1>Product Catalog</h1>

    <?php if (isset($user)): ?>
        <div class="profile-container">
            <p class="name-admin">Name: <?= htmlspecialchars($user["name"]) ?></p>
            <p class="logout"><a href="./../logout.php">Log out</a></p>
        </div>
        <div class="product-catalog">
            <table>
                <caption>Products</caption>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Modify</th>
                    </tr>
                    <tbody>
                        <tr>
                            <td><input type="text" disabled></td>
                            <td><input type="text" disabled></td>
                            <td><input type="text" disabled></td>
                            <td>
                                <button>Edit</button>
                                <button>Delete</button>
                            </td>
                        </tr>
                    </tbody>
                </thead>
            </table>
            <tbody>

            </tbody>
        </div>
    <?php else: ?>
        <div class="container">
            <h1>Unauthorized Access!</h1>
            <p><a href="../index.php">Back</a></p>
        </div>
    <?php endif;?>
</body>
</html>