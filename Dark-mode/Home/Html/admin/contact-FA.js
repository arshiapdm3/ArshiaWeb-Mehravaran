const sendBtn = document.querySelector(".contact-button");

// ===== Modal =====
const modalOverlay = document.getElementById("modal-overlay");
const modalText = document.getElementById("modal-text");

function showModal(message) {
    modalText.textContent = message;

    modalOverlay.style.display = "flex";

    setTimeout(() => {
        modalOverlay.classList.add("show");
    }, 10);

    setTimeout(() => {
        modalOverlay.classList.remove("show");
        modalOverlay.style.display = "none";
    }, 3000);
}

// ===== Error helper =====
function setError(id, message) {
    document.getElementById(id).textContent = message;
}

function clearErrors() {
    setError("error-name", "");
    setError("error-email", "");
    setError("error-message", "");
}

// ===== Save to LocalStorage =====
function saveMessage(name, email, message) {
    let messages = JSON.parse(localStorage.getItem("messages")) || [];

    messages.push({
        name,
        email,
        message,
        date: new Date().toLocaleString()
    });

    localStorage.setItem("messages", JSON.stringify(messages));
}

// ===== Click Event =====
sendBtn.addEventListener("click", function () {

    clearErrors();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("massage").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let hasError = false;

    if (!name) {
        setError("error-name", "نام خود را وارد کنید.");
        hasError = true;
    }

    if (!email) {
        setError("error-email", "ایمیل خود را وارد کنید.");
        hasError = true;
    } else if (!emailPattern.test(email)) {
        setError("error-email", "ایمیل معتبر نیست.");
        hasError = true;
    }

    if (!message) {
        setError("error-message", "پیام خود را وارد کنید.");
        hasError = true;
    }

    if (hasError) return;

    saveMessage(name, email, message);

    // clear inputs
    document.getElementById("contact-name").value = "";
    document.getElementById("contact-email").value = "";
    document.getElementById("massage").value = "";

    // show modal instead of alert
    showModal(". پیام ذخیره شد");
});