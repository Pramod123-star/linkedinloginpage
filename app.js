// ---------- FORM SWITCHING ----------
const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");

sign_up_btn.addEventListener("click", () => {
  container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener("click", () => {
  container.classList.remove("sign-up-mode");
});

// ---------- VALIDATION FUNCTION ----------
function validateForm(form) {
  let valid = true;
  const inputs = form.querySelectorAll("input[type='text'], input[type='email'], input[type='password']");
  
  // remove old errors
  form.querySelectorAll(".error-msg").forEach(e => e.remove());

  inputs.forEach(input => {
    if (input.value.trim() === "") {
      showError(input, "This field cannot be empty");
      valid = false;
    } else if (input.type === "password" && input.value.length < 6) {
      showError(input, "Password must be at least 6 characters");
      valid = false;
    }
  });

  return valid;
}

// ---------- SHOW ERROR ----------
function showError(input, message) {
  const div = document.createElement("p");
  div.className = "error-msg";
  div.style.color = "red";
  div.style.fontSize = "13px";
  div.style.marginTop = "-10px";
  div.style.marginBottom = "10px";
  div.innerText = message;
  input.parentElement.after(div);
}

// ---------- SIGN-IN FORM ----------
document.querySelector(".sign-in-form").addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  if (validateForm(this)) {
    alert("Login Successful!");
  }
});

// ---------- SIGN-UP FORM ----------
document.querySelector(".sign-up-form").addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  if (validateForm(this)) {
    alert("Registration Successful!");
  }
});
