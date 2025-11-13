<?php

session_start();

session_destroy();

// header("Location: sampleindex.php");
header("Location: index.php");
exit;