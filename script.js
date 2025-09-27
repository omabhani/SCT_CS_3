const passwordInput = document.getElementById("password");
const strengthBar = document.getElementById("strength");
const strengthText = document.getElementById("strength-text");

const criteria = {
  length: document.getElementById("length"),
  uppercase: document.getElementById("uppercase"),
  lowercase: document.getElementById("lowercase"),
  number: document.getElementById("number"),
  special: document.getElementById("special")
};

passwordInput.addEventListener("input", () => {
  const password = passwordInput.value;
  let score = 0;

  // Length
  if (password.length >= 8) {
    score++;
    criteria.length.classList.add("valid");
  } else {
    criteria.length.classList.remove("valid");
  }

  // Uppercase
  if (/[A-Z]/.test(password)) {
    score++;
    criteria.uppercase.classList.add("valid");
  } else {
    criteria.uppercase.classList.remove("valid");
  }

  // Lowercase
  if (/[a-z]/.test(password)) {
    score++;
    criteria.lowercase.classList.add("valid");
  } else {
    criteria.lowercase.classList.remove("valid");
  }

  // Number
  if (/[0-9]/.test(password)) {
    score++;
    criteria.number.classList.add("valid");
  } else {
    criteria.number.classList.remove("valid");
  }

  // Special character
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    score++;
    criteria.special.classList.add("valid");
  } else {
    criteria.special.classList.remove("valid");
  }

  // Update strength bar
  const percentage = (score / 5) * 100;
  strengthBar.style.width = percentage + "%";

  if (score <= 2) {
    strengthBar.style.background = "red";
    strengthText.textContent = "Weak";
  } else if (score === 3) {
    strengthBar.style.background = "orange";
    strengthText.textContent = "Medium";
  } else if (score === 4) {
    strengthBar.style.background = "yellowgreen";
    strengthText.textContent = "Strong";
  } else {
    strengthBar.style.background = "green";
    strengthText.textContent = "Very Strong";
  }
});
