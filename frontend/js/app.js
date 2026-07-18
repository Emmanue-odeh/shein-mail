const registerForm = document.getElementById("registerForm");


if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const fullName = document.getElementById("fullName");
        const username = document.getElementById("username");
        const password = document.getElementById("password");
        const confirmPassword = document.getElementById("confirmPassword");

        console.log("Full Name:", fullName.value);
        console.log("Username:", username.value);
        console.log("Password:", password.value);
        console.log("Confirm Password:", confirmPassword.value);

        if (
            FullNameValue === "" ||
            usernameValue === "" ||
            passwordValue === "" ||
            confirmPasswordValue === ""
        ) {

            alert("Please fill in all the fields.");

            return;
        }

        alert("Everything looks good!");

    });

}