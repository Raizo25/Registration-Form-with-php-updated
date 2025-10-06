<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Success</title>
</head>
<body>
    <h2>Registered Successfully!</h2>

    <?php
    if ($_SERVER["REQUEST_METHOD"] == "POST") {
        $firstName = htmlspecialchars($_POST["firstName"]);
        $middleName = htmlspecialchars($_POST["middleName"]);
        $lastName = htmlspecialchars($_POST["lastName"]);
        $idNumber = htmlspecialchars($_POST["idNumber"]);
        $technology = htmlspecialchars($_POST["technology"]);
        $batch = htmlspecialchars($_POST["batch"]);
        $contactNumber = htmlspecialchars($_POST["contactNumber"]);

        echo "<p><strong>First Name:</strong> $firstName</p>";
        echo "<p><strong>Middle Name:</strong> $middleName</p>";
        echo "<p><strong>Last Name:</strong> $lastName</p>";
        echo "<p><strong>ID Number:</strong> $idNumber</p>";
        echo "<p><strong>Technology:</strong> $technology</p>";
        echo "<p><strong>Batch:</strong> $batch</p>";
        echo "<p><strong>Contact Number:</strong> $contactNumber</p>";
    } else {
        echo "<p>No data received.</p>";
    }
    ?>

    <a href="index.html">Go Back to Registration Form</a>
</body>
</html>
