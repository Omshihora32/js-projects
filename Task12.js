// Input fields
const nameInput = document.querySelector("#Name");
const emailInput = document.querySelector("#Email");
const passwordInput = document.querySelector("#passcode");

// Error elements
const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const passwordError = document.querySelector("#passwordError");

// Form & button
const form = document.querySelector(".form");
const submitBtn = document.querySelector("#submit");

// Regex (declared once)
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^.{8,}$/;

// ---------- Validation Functions (PURE) ----------

function validateName() {
    return nameInput.value.trim().length >= 3;
}

function validateEmail() {
    return emailRegex.test(emailInput.value.trim());
}

function validatePassword() {
    return passwordRegex.test(passwordInput.value);
}

function isFormValid() {
    return (
        validateName() &&
        validateEmail() &&
        validatePassword()
    );
}

// ---------- UI Update Function ----------

function updateUI() {
    // Name
    nameError.style.visibility = validateName() ? "hidden" : "visible";

    // Email
    emailError.style.visibility = validateEmail() ? "hidden" : "visible";

    // Password
    passwordError.style.visibility = validatePassword() ? "hidden" : "visible";

    // Button state
    if (isFormValid()) {
        submitBtn.classList.add("active");
        submitBtn.disabled = false;
    } else {
        submitBtn.classList.remove("active");
        submitBtn.disabled = true;
    }
}

// ---------- Event Listeners ----------

form.addEventListener("input", updateUI);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!isFormValid()) {
        updateUI();
        return;
    }

    // Form is valid — proceed
    console.log("Form submitted successfully");
});