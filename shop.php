<?php
session_start();

if (isset($_SESSION["user_id"]))
{
    $mysqli = require __DIR__ . "/database/database.php";

    $sql = "SELECT * FROM user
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
    <title>Shop</title>
    <link rel="stylesheet" href="./styles/shop.css">
    <script defer src="./scripts/shop.js"></script>
</head>
<body>

    <?php if (isset($user)): ?>
            <header>
                <button class="menu-btn js-menu-nav-btn">Menu</button>
                <nav>
                    <a href="./index.php" >
                        <p class="logo">Nirvana Bakeshop</p>
                    </a>
                    <div class="nav-links">
                        <a href="./index.php">Home</a>
                        <a href="./shop.php">Shop</a>
                        <a href="./about.php">About</a>
                        <button class="js-account-btn account-btn">Account</button>
                    </div>
                </nav>
            </header>
            <main>
                <div class="top-part">
                    <p class="display-txt-area hidden-right">
                        Hello Mon!
                    </p>
                </div>
                <div class="searching-area">
                    <input type="text" class="js-search-input">
                    <button class="js-search-btn">Search</button>
                    <button class="js-all-btn">All</button>
                    <button class="js-order-btn order">Cart <p class="js-product-counter product-counter">0</p></button>
                </div>
                <div class="products-area">
                </div>
            </main>
            <footer>
                <p>&copy;2025 Nirvana Bakeshop. All rights reserved. </p>
            </footer>


            <!-- open-modal -->
            <div class="modal">
                <div class="img-container">
                    <img src="" alt="">
                </div>
                <div class="description">
                    <h4 class="product-name">Name</h4>
                    <p class="product-price">Price: ₱</p>
                    <div class="qty-modifiers">
                        <button id="decrement">-</button>
                        <p class="product-qty">Quantity: </p>
                        <button id="increment">+</button>
                    </div>
                    <p class="product-total">Total: ₱</p>
                    <button class="js-add-btn">Add to cart</button>
                    <button class="js-cancel-btn">Cancel</button>
                </div>
            </div>

    <?php else: ?>
        <div class="need-login">
            <h2>You need to log in your account!</h2>
            <p><a href="login.php">Log in</a> or <a href="signup.php">sign up</a></p>
            <a href="index.php">Home</a>
        </div>
        
    <?php endif;?>
</body>
</html>