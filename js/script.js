//for_Navbar

document.addEventListener("DOMContentLoaded", function () {
  // =====================================
  // NAVBAR ELEMENTS
  // =====================================

  const menuBtn = document.getElementById("menuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const menuIcon = document.getElementById("menuIcon");

  // =====================================
  // OPEN MOBILE MENU
  // =====================================

  function openMenu() {
    if (!mobileNav || !menuIcon || !menuBtn) return;

    mobileNav.classList.remove("hidden");
    menuIcon.classList.replace("fa-bars", "fa-xmark");

    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Close navigation menu");
  }

  // =====================================
  // CLOSE MOBILE MENU
  // =====================================

  function closeMenu() {
    if (!mobileNav || !menuIcon || !menuBtn) return;

    mobileNav.classList.add("hidden");
    menuIcon.classList.replace("fa-xmark", "fa-bars");

    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation menu");
  }

  // =====================================
  // TOGGLE MOBILE MENU
  // =====================================

  if (menuBtn && mobileNav && menuIcon) {
    menuBtn.addEventListener("click", function (event) {
      event.stopPropagation();

      if (mobileNav.classList.contains("hidden")) {
        openMenu();
      } else {
        closeMenu();
      }
    });

    // Close when clicking outside navbar
    document.addEventListener("click", function (event) {
      if (
        !mobileNav.contains(event.target) &&
        !menuBtn.contains(event.target)
      ) {
        closeMenu();
      }
    });

    // Close after clicking a navigation link
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // Close with Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // Close when switching to desktop size
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1100) {
        closeMenu();
      }
    });
  }

  // =====================================
  // ACTIVE NAVIGATION LINK
  // =====================================

  const currentPath = window.location.pathname;
  let currentPage = currentPath.split("/").pop();

  // Homepage default
  if (currentPage === "") {
    currentPage = "index.html";
  }

  // Select desktop and mobile navigation links
  const navLinks = document.querySelectorAll("#desktopNav a, #mobileNav a");

  navLinks.forEach(function (link) {
    const linkUrl = new URL(link.href, window.location.href);
    const linkPage = linkUrl.pathname.split("/").pop();

    if (currentPage === linkPage) {
      // Active text color using Tailwind
      link.classList.remove("text-black");
      link.classList.add("!text-[#131C7D]");

      // Active underline for desktop navigation
      if (link.closest("#desktopNav")) {
        link.classList.add("after:!scale-x-100");
      }
    }
  });
});

//validation for login_page

// =====================================
// SELECT HTML ELEMENTS
// =====================================

const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const togglePassword = document.getElementById("togglePassword");
const eyeIcon = document.getElementById("eyeIcon");

// =====================================
// REGEX VALIDATION
// =====================================

// Email validation
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Password validation:
// Minimum 8 characters
// At least one uppercase letter
// At least one lowercase letter
// At least one number
// At least one special character

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%&*])[A-Za-z\d@#$!%&*]{8,}$/;

// =====================================
// SHOW / HIDE PASSWORD
// =====================================

togglePassword.addEventListener("click", function () {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";

    eyeIcon.classList.replace("fa-eye", "fa-eye-slash");

    togglePassword.setAttribute("aria-label", "Hide password");
    togglePassword.setAttribute("aria-pressed", "true");
  } else {
    passwordInput.type = "password";

    eyeIcon.classList.replace("fa-eye-slash", "fa-eye");

    togglePassword.setAttribute("aria-label", "Show password");
    togglePassword.setAttribute("aria-pressed", "false");
  }
});

// =====================================
// EMAIL VALIDATION FUNCTION
// =====================================

function validateEmail() {
  const email = emailInput.value.trim();

  if (email === "") {
    emailError.textContent = "Email is required.";

    emailError.classList.remove("hidden");

    emailInput.classList.add("!border-red-500");

    return false;
  } else if (!emailRegex.test(email)) {
    emailError.textContent = "Please enter a valid email address.";

    emailError.classList.remove("hidden");

    emailInput.classList.add("!border-red-500");

    return false;
  } else {
    emailError.classList.add("hidden");

    emailInput.classList.remove("!border-red-500");

    return true;
  }
}

// =====================================
// PASSWORD VALIDATION FUNCTION
// =====================================

function validatePassword() {
  const password = passwordInput.value;

  if (password === "") {
    passwordError.textContent = "Password is required.";

    passwordError.classList.remove("hidden");

    passwordInput.classList.add("!border-red-500");

    return false;
  } else if (!passwordRegex.test(password)) {
    passwordError.textContent =
      "Password must have at least 8 characters, uppercase, lowercase, number and special character.";

    passwordError.classList.remove("hidden");

    passwordInput.classList.add("!border-red-500");

    return false;
  } else {
    passwordError.classList.add("hidden");

    passwordInput.classList.remove("!border-red-500");

    return true;
  }
}

// =====================================
// FORM SUBMIT VALIDATION
// =====================================

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const emailValid = validateEmail();

  const passwordValid = validatePassword();

  if (emailValid && passwordValid) {
    alert("Form validation successful!");

    // Your login API request will go here.
  }
});

// =====================================
// LIVE VALIDATION
// =====================================

emailInput.addEventListener("input", function () {
  if (emailInput.value.trim() !== "") {
    validateEmail();
  } else {
    emailError.classList.add("hidden");
    emailInput.classList.remove("!border-red-500");
  }
});

passwordInput.addEventListener("input", function () {
  if (passwordInput.value !== "") {
    validatePassword();
  } else {
    passwordError.classList.add("hidden");
    passwordInput.classList.remove("!border-red-500");
  }
});

//registration page validation

document.addEventListener("DOMContentLoaded", function () {
  const registrationForm = document.getElementById("registrationForm");

  // Stop if this is not the registration page
  if (!registrationForm) return;

  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const mobile = document.getElementById("mobile");
  const registerBtn = document.getElementById("registerBtn");

  const inputs = [
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
    mobile,
  ];

  // Check that all required elements exist
  if (inputs.some((input) => !input) || !registerBtn) {
    console.error(
      "Registration form elements are missing. Check your HTML IDs.",
    );
    return;
  }

  // Regex patterns
  const nameRegex = /^[A-Z][a-zA-Z]*$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const specialCharRegex = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?]/;
  const mobileRegex = /^[6-9]\d{9}$/;

  // Show error message using innerText
  function showError(input, message) {
    const error = document.getElementById(input.id + "Error");

    if (!error) return;

    error.innerText = message;
    error.classList.remove("hidden");
    input.classList.add("!border-red-500");
  }

  // Remove error message
  function removeError(input) {
    const error = document.getElementById(input.id + "Error");

    if (!error) return;

    error.innerText = "";
    error.classList.add("hidden");
    input.classList.remove("!border-red-500");
  }

  // First Name Validation
  function validateFirstName() {
    const value = firstName.value.trim();

    if (value === "") {
      showError(firstName, "First name is required.");
      return false;
    }

    if (!nameRegex.test(value)) {
      showError(
        firstName,
        "First letter must be capital. Only letters are allowed.",
      );
      return false;
    }

    removeError(firstName);
    return true;
  }

  // Last Name Validation
  function validateLastName() {
    const value = lastName.value.trim();

    if (value === "") {
      showError(lastName, "Last name is required.");
      return false;
    }

    if (!nameRegex.test(value)) {
      showError(
        lastName,
        "First letter must be capital. Only letters are allowed.",
      );
      return false;
    }

    removeError(lastName);
    return true;
  }

  // Email Validation
  function validateEmail() {
    const value = email.value.trim();

    if (value === "") {
      showError(email, "Email address is required.");
      return false;
    }

    if (!emailRegex.test(value)) {
      showError(email, "Please enter a valid email address.");
      return false;
    }

    removeError(email);
    return true;
  }

  // Create Password Validation
  function validatePassword() {
    const value = password.value;

    if (value === "") {
      showError(password, "Password is required.");
      return false;
    }

    if (value.length < 8) {
      showError(password, "Password must contain at least 8 characters.");
      return false;
    }

    if (/\s/.test(value)) {
      showError(password, "Password must not contain spaces.");
      return false;
    }

    if (!specialCharRegex.test(value)) {
      showError(
        password,
        "Password must contain at least one special character, e.g. @, #, $ or !.",
      );
      return false;
    }

    removeError(password);
    return true;
  }

  // Confirm Password Validation
  function validateConfirmPassword() {
    const value = confirmPassword.value;

    if (value === "") {
      showError(confirmPassword, "Please confirm your password.");
      return false;
    }

    if (value !== password.value) {
      showError(
        confirmPassword,
        "Confirm password must match Create Password.",
      );
      return false;
    }

    removeError(confirmPassword);
    return true;
  }

  // Mobile Number Validation
  function validateMobile() {
    const value = mobile.value.trim();

    if (value === "") {
      showError(mobile, "Mobile number is required.");
      return false;
    }

    const cleanedMobile = value.replace(/^\+91\s*/, "").replace(/[\s-]/g, "");

    if (!mobileRegex.test(cleanedMobile)) {
      showError(mobile, "Enter a valid 10-digit Indian mobile number.");
      return false;
    }

    removeError(mobile);
    return true;
  }

  // Show / Hide Password
  function togglePasswordVisibility(buttonId, inputId) {
    const button = document.getElementById(buttonId);
    const input = document.getElementById(inputId);

    if (!button || !input) return;

    const icon = button.querySelector("i");

    button.addEventListener("click", function () {
      if (input.type === "password") {
        input.type = "text";

        if (icon) {
          icon.classList.replace("fa-eye", "fa-eye-slash");
        }

        button.setAttribute("aria-label", "Hide password");
      } else {
        input.type = "password";

        if (icon) {
          icon.classList.replace("fa-eye-slash", "fa-eye");
        }

        button.setAttribute("aria-label", "Show password");
      }
    });
  }

  togglePasswordVisibility("togglePassword", "password");
  togglePasswordVisibility("toggleConfirmPassword", "confirmPassword");

  // Live Validation
  firstName.addEventListener("input", validateFirstName);
  lastName.addEventListener("input", validateLastName);
  email.addEventListener("input", validateEmail);

  password.addEventListener("input", function () {
    validatePassword();

    if (confirmPassword.value !== "") {
      validateConfirmPassword();
    }
  });

  confirmPassword.addEventListener("input", validateConfirmPassword);
  mobile.addEventListener("input", validateMobile);

  // Validate on Blur
  inputs.forEach(function (input) {
    input.addEventListener("blur", function () {
      if (input === firstName) validateFirstName();
      if (input === lastName) validateLastName();
      if (input === email) validateEmail();
      if (input === password) validatePassword();
      if (input === confirmPassword) validateConfirmPassword();
      if (input === mobile) validateMobile();
    });
  });

  // Register Now Button
  registerBtn.addEventListener("click", function (event) {
    event.preventDefault();

    const firstNameValid = validateFirstName();
    const lastNameValid = validateLastName();
    const emailValid = validateEmail();
    const passwordValid = validatePassword();
    const confirmPasswordValid = validateConfirmPassword();
    const mobileValid = validateMobile();

    const isFormValid =
      firstNameValid &&
      lastNameValid &&
      emailValid &&
      passwordValid &&
      confirmPasswordValid &&
      mobileValid;

    if (isFormValid) {
      alert("Registration validation successful!");

      // Connect your backend registration API here.
    } else {
      // Find the first invalid input without using an invalid CSS selector
      const firstInvalid = inputs.find(function (input) {
        return input.classList.contains("!border-red-500");
      });

      if (firstInvalid) {
        firstInvalid.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

        firstInvalid.focus();
      }
    }
  });

  console.log("Registration validation initialized successfully.");
});
