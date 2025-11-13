<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nirvana Bakeshop</title>
    <link rel="stylesheet" href="styles/index.css">
    <script defer src="./scripts/index.js"></script>
</head>
<body>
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
        <!-- <div class="profile">
            <div>
                <h4>Account</h4>
                <p class="js-name">Name: </p>
                <p class="js-email">Email: </p>
            </div>
            <button class="js-profile-close-btn">Close</button>
        </div> -->
    </header>
    <main>
        <div class="top-part">
            <div class="left-part">
                <h1 class="hidden-top">Nirvana <br> Bakeshop</h1>
                <p class="hidden-bottom">
                    "Indulge the luxerious and heavenly taste of pastry made by Nirvana bakeshop."
                </p>
            </div>
        </div>
        <div class="promotion-section">
            <div>
                <div class="text-prompt">
                    <h4>Crisp. Buttery. Irresistible.</h4>
                    <p class="text-description">
                        Our pastry breads redefine freshness—crafted with premium ingredients, baked daily, and served warm. One bite is all it takes to fall in love.
                    </p>
                </div>
                <div class="vid-container hidden-right">
                    <video src="./video/bread_video.mp4" autoplay loop muted></video>
                </div>
            </div>
            <div class="separator"></div>
        </div>
        <div class="products-three-famous">
            <h4 class="hidden-left">"Our Best Selling Products"</h4>
            <div class="product hidden-left-1">
                <div class="img-container">
                    <img src="./images/ensaymada.jpg" alt="bread">
                </div>
                <h3>Classic Ensaymada</h3>
            </div>
            <div class="product hidden-left-2">
                <div class="img-container">
                    <img src="./images/starbread.jpg" alt="bread">
                </div>
                <h3>Starbread</h3>
            </div>
            <div class="product hidden-left-3">
                <div class="img-container">
                    <img src="./images/double_buddy.png" alt="bread">
                </div>
                <h3>Double Buddy</h3>
            </div>
            <div class="separator"></div>
        </div>
        <div class="other-description">
            <div class="text-about-nirvana">
                <p class="hidden-left">
                    <span>Your Morning Made Better!</span><br/>
                    Pair our freshly baked breads with your favorite coffee or juice and enjoy the perfect start to your day — only at Nirvana Bakeshop.
                    Taste the freshness. Feel the warmth. Every morning, baked just for you.
                </p>
                <div class="img-container hidden-right">
                    <img src="./images/breadandcoffee.jpg" alt="breadandcoffee">
                </div>
            </div>
            <div class="text-about-nirvana ">
                <p class="hidden-right">
                    <span>Where Every Bite Brings Family Together</span><br/>
                    Nothing beats the joy of sharing freshly baked bread with the ones you love.
                    From our oven to your table — Nirvana Bakeshop makes every meal a memory.
                </p>
                <div class="img-container hidden-left">
                    <img src="./images/family.jpg" alt="family">
                </div>
            </div>
            <div class="text-about-nirvana">
                <p class="hidden-left">
                    <span>Baked with Passion, Crafted by Hand.</span><br/>
                    At Nirvana Bakeshop, every loaf tells a story — of early mornings, warm ovens, and a baker’s love for the craft.
                    Because great bread isn’t just made — it’s created with heart.
                </p>
                <div class="img-container hidden-right">
                    <img src="./images/baker.png" alt="baker">
                </div>
            </div>
        </div>
    </main>
    <footer>
        <p>&copy;2025 Nirvana Bakeshop. All rights reserved. </p>
    </footer>
</body>
</html>