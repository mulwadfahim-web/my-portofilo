
<?php

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = htmlspecialchars($_POST["name"]);
    $usn = htmlspecialchars($_POST["usn"]);
    $dob = htmlspecialchars($_POST["dob"]);
    $gender = htmlspecialchars($_POST["gender"]);
    $email = htmlspecialchars($_POST["email"]);
    $mobile = htmlspecialchars($_POST["mobile"]);
    $address = htmlspecialchars($_POST["address"]);
    $course = htmlspecialchars($_POST["course"]);
    $semester = htmlspecialchars($_POST["semester"]);

} else {
    header("Location: index.php");
    exit();
}

?>

<!DOCTYPE html>
<html>
<head>
    <title>Registration Details</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>

<div class="container">

    <h2>Registration Successful!</h2>

    <h3>Submitted Student Details</h3>

    <p><b>Student Name:</b> <?php echo $name; ?></p>

    <p><b>USN:</b> <?php echo $usn; ?></p>

    <p><b>Date of Birth:</b> <?php echo $dob; ?></p>

    <p><b>Gender:</b> <?php echo $gender; ?></p>

    <p><b>Email:</b> <?php echo $email; ?></p>

    <p><b>Mobile Number:</b> <?php echo $mobile; ?></p>

    <p><b>Address:</b> <?php echo $address; ?></p>

    <p><b>Course:</b> <?php echo $course; ?></p>

    <p><b>Semester:</b> <?php echo $semester; ?></p>

    <button onclick="window.location.href='index.php'">
        Back to Registration
    </button>

</div>

</body>
</html>
