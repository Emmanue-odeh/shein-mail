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

        const fullNameValue = fullName.value;
        const usernameValue = username.value;
        const passwordValue = password.value;
        const confirmPasswordValue = confirmPassword.value;

        if (
            fullNameValue === "" ||
            usernameValue === "" ||
            passwordValue === "" ||
            confirmPasswordValue === ""
        ) {

            alert("Please fill in all the fields.");

            return;
        }
               if (passwordValue !== confirmPasswordValue) {

                    alert("incorrect passwords");

                  return;

            }



                if (passwordValue.length < 8) {


                    alert("Password must be at least 8 characters long.");

                    return;
                }

                if (usernameValue.includes(" ")) {

                       alert("Username cannot contain spaces.");

                             return;

                }

                  alert("Registration Successful!");
    
    });

}