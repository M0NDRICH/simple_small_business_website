<?php
    $is_invalid = false;
    if ($_SERVER["REQUEST_METHOD"] === "POST")
    {
        $mysqli = require __DIR__ . "/database/database.php";

        $sql = sprintf("SELECT * FROM user
                        WHERE email = '%s'",
                        $mysqli->real_escape_string($_POST["email"]));

        $result = $mysqli->query($sql);

        $user = $result->fetch_assoc();

        // var_dump($user);
        // exit;
        if ($user)
        {
            if (password_verify($_POST["password"], $user["password_hash"]))
            {
                // die("login successful");
                session_start();

                session_regenerate_id();

                $_SESSION["user_id"] = $user["id"];
                $_SESSION["user_email"] = $user["email"];

                header("Location: index.php");
                exit();
            }
        }
        $is_invalid = true;
    }
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login</title>

    <link rel="stylesheet" href="./styles/login.css">
</head>
<body>
    <div class="container">
        <h1>Login</h1>

        <?php if ($is_invalid): ?>
            <em>Invalid Login</em>
        <?php endif; ?>

        <form action="" method="post">
            <label for="email">Email</label>
            <input type="email" name="email" id="email"
            value="<?= htmlspecialchars($_POST["email"] ?? "")?>"/>

            <label for="password">Password</label>
            <input type="password" name="password" id="password"/>

            <button>Log in</button>
        </form>
    </div>
</body>
</html>