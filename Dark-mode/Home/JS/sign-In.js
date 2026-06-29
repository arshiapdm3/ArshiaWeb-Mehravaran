//
// window.addEventListener("DOMContentLoaded", () => {
//
//     const SignIn = document.getElementById("sign-in");
//     const Overlay = document.getElementById("overlay");
//
//     const Names = document.getElementById("Names");
//     const Emails = document.getElementById("Emails");
//     const Passwords = document.getElementById("passwords");
//
//     const nameError = document.getElementById("name-error");
//     const emailError = document.getElementById("email-error");
//     const passwordError = document.getElementById("password-error");
//
//     const headerUser = document.getElementById("header-user");
//
//     /* OPEN */
//     window.signIn = function () {
//         Overlay.classList.add("active");
//         SignIn.style.opacity = "1";
//         SignIn.style.right = "calc(50% - 10rem)";
//     };
//
//     /* CLOSE */
//     window.CloseSignIn = function () {
//         Overlay.classList.remove("active");
//         SignIn.style.opacity = "0";
//         SignIn.style.right = "-20rem";
//         clearErrors();
//     };
//
//     Overlay.onclick = CloseSignIn;
//
//     SignIn.addEventListener("click", (e) => {
//         e.stopPropagation();
//     });
//
//     /* PASSWORD TOGGLE */
//     window.togglePassword = function () {
//         Passwords.type = (Passwords.type === "password") ? "text" : "password";
//     };
//
//     /* VALIDATIONS */
//     function isValidName(name) {
//         return /^[A-Za-z\s]+$/.test(name);
//     }
//
//     function isValidEmail(email) {
//         return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
//     }
//
//     function isValidPassword(pass) {
//         return /^[0-9]{8,}$/.test(pass);
//     }
//
//     /* CLEAR ERRORS */
//     function clearErrors() {
//         nameError.innerText = "";
//         emailError.innerText = "";
//         passwordError.innerText = "";
//     }
//
//     /* INPUT EVENTS */
//     Names.addEventListener("input", () => {
//         nameError.innerText = "";
//     });
//
//     Emails.addEventListener("input", () => {
//         emailError.innerText = "";
//     });
//
//     Passwords.addEventListener("input", () => {
//         passwordError.innerText = "";
//     });
//
//     /* SUBMIT */
//     window.Submits = function () {
//
//         clearErrors();
//
//         const name = Names.value.trim();
//         const email = Emails.value.trim();
//         const password = Passwords.value.trim();
//
//         let valid = true;
//
//         if (name === "") {
//             nameError.innerText = "Name is required";
//             valid = false;
//         } else if (!isValidName(name)) {
//             nameError.innerText = "Only English letters allowed";
//             valid = false;
//         }
//
//         if (email === "") {
//             emailError.innerText = "Email is required";
//             valid = false;
//         } else if (!isValidEmail(email)) {
//             emailError.innerText = "Must be valid @gmail.com email";
//             valid = false;
//         }
//
//         if (password === "") {
//             passwordError.innerText = "Password is required";
//             valid = false;
//         } else if (!isValidPassword(password)) {
//             passwordError.innerText = "Only numbers, min 8 digits";
//             valid = false;
//         }
//
//         if (!valid) return;
//
//         /* فقط نمایش اسم */
//         if (headerUser) {
//             headerUser.innerText = name;
//         }
//
//         /* clear inputs */
//         Names.value = "";
//         Emails.value = "";
//         Passwords.value = "";
//
//         CloseSignIn();
//     };
//
// });

window.addEventListener("DOMContentLoaded", () => {

    const SignIn = document.getElementById("sign-in");
    const Overlay = document.getElementById("overlay");

    const Names = document.getElementById("Names");
    const Emails = document.getElementById("Emails");
    const Passwords = document.getElementById("passwords");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const passwordError = document.getElementById("password-error");

    // متن Sign in در هدر
    const headerUser = document.getElementById("header-user");

    /* OPEN */
    window.signIn = function () {
        Overlay.classList.add("active");
        SignIn.style.opacity = "1";
        SignIn.style.right = "calc(50% - 10rem)";
    };

    /* CLOSE */
    window.CloseSignIn = function () {
        Overlay.classList.remove("active");
        SignIn.style.opacity = "0";
        SignIn.style.right = "-20rem";
        clearErrors();
    };

    Overlay.onclick = CloseSignIn;

    SignIn.addEventListener("click", (e) => {
        e.stopPropagation();
    });

    /* PASSWORD TOGGLE */
    window.togglePassword = function () {
        Passwords.type = Passwords.type === "password" ? "text" : "password";
    };

    /* VALIDATIONS */
    function isValidName(name) {
        return /^[A-Za-z\s]+$/.test(name);
    }

    function isValidEmail(email) {
        return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
    }

    function isValidPassword(pass) {
        return /^[0-9]{8,}$/.test(pass);
    }

    /* CLEAR ERRORS */
    function clearErrors() {
        nameError.innerText = "";
        emailError.innerText = "";
        passwordError.innerText = "";
    }

    /* INPUT EVENTS */
    Names.addEventListener("input", () => {
        nameError.innerText = "";
    });

    Emails.addEventListener("input", () => {
        emailError.innerText = "";
    });

    Passwords.addEventListener("input", () => {
        passwordError.innerText = "";
    });

    /* SUBMIT */
    window.Submits = function () {

        clearErrors();

        const name = Names.value.trim();
        const email = Emails.value.trim();
        const password = Passwords.value.trim();

        let valid = true;

        if (name === "") {
            nameError.innerText = "Name is required";
            valid = false;
        } else if (!isValidName(name)) {
            nameError.innerText = "Only English letters allowed";
            valid = false;
        }

        if (email === "") {
            emailError.innerText = "Email is required";
            valid = false;
        } else if (!isValidEmail(email)) {
            emailError.innerText = "Must be valid @gmail.com email";
            valid = false;
        }

        if (password === "") {
            passwordError.innerText = "Password is required";
            valid = false;
        } else if (!isValidPassword(password)) {
            passwordError.innerText = "Only numbers, min 8 digits";
            valid = false;
        }

        if (!valid) return;

        // تغییر متن Sign in به نام کاربر
        if (headerUser) {
            headerUser.textContent = name;
        }

        // پاک کردن فیلدها
        Names.value = "";
        Emails.value = "";
        Passwords.value = "";

        // بستن فرم
        CloseSignIn();
    };

});