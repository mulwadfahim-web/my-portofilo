
$(document).ready(function () {

    $("#regForm").submit(function (event) {

        let name = $("#name").val().trim();
        let usn = $("#usn").val().trim();
        let email = $("#email").val().trim();
        let mobile = $("#mobile").val().trim();

        // JavaScript validation
        if (name === "" || usn === "" ||
            email === "" || mobile === "") {

            alert("Please fill all required fields.");
            event.preventDefault();
            return;
        }

        // jQuery validation
        if (!/^[0-9]{10}$/.test(mobile)) {
            alert("Enter a valid 10-digit mobile number.");
            event.preventDefault();
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Enter a valid email address.");
            event.preventDefault();
            return;
        }

        alert("Registration submitted successfully!");
    });

});
