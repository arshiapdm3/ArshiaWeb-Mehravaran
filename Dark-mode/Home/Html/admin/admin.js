function login() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "Dark-mode" && password === "ArshiaWeb") {

        localStorage.setItem("adminLogin", "true");

        window.location.href = "messages.html";

    } else {

        alert("Username یا Password اشتباه است.");

    }

}