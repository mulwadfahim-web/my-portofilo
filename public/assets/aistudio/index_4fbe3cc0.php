
<!DOCTYPE html>
<html>
<head>
    <title>Student Registration Form</title>
    <link rel="stylesheet" href="style.css">

    <!-- jQuery library -->
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <script src="script.js" defer></script>
</head>

<body>

<div class="container">
    <h2>Student Registration Form</h2>

    <form action="process.php" method="POST" id="regForm">

        <label>Student Name:</label>
        <input type="text" name="name" id="name" required>

        <label>USN:</label>
        <input type="text" name="usn" id="usn" required>

        <label>Date of Birth:</label>
        <input type="date" name="dob" required>

        <label>Gender:</label>
        <div class="gender">
            <input type="radio" name="gender" value="Male" required> Male
            <input type="radio" name="gender" value="Female"> Female
        </div>

        <label>Email:</label>
        <input type="email" name="email" id="email" required>

        <label>Mobile Number:</label>
        <input type="tel" name="mobile" id="mobile"
               pattern="[0-9]{10}" maxlength="10" required>

        <label>Address:</label>
        <textarea name="address" required></textarea>

        <label>Course:</label>
        <select name="course" required>
            <option value="">Select Course</option>
            <option value="CSE">CSE</option>
            <option value="AIML">AIML</option>
            <option value="ECE">ECE</option>
            <option value="ISE">ISE</option>
        </select>

        <label>Semester:</label>
        <select name="semester" required>
            <option value="">Select Semester</option>
            <option value="1st">1st Semester</option>
            <option value="2nd">2nd Semester</option>
            <option value="3rd">3rd Semester</option>
            <option value="4th">4th Semester</option>
            <option value="5th">5th Semester</option>
            <option value="6th">6th Semester</option>
            <option value="7th">7th Semester</option>
            <option value="8th">8th Semester</option>
        </select>

        <div class="buttons">
            <button type="submit">Submit</button>
            <button type="reset" class="reset">Reset</button>
        </div>

    </form>
</div>

</body>
</html>
