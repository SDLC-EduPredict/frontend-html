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

//Register page validation

function initRegistrationValidation() {
  const registrationForm = document.getElementById("registrationForm");

  if (!registrationForm) return;

  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const mobile = document.getElementById("mobile");
  const registerBtn = document.getElementById("registerBtn");
  const userType = document.getElementById("userType");

  const inputs = [
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
    mobile,
  ];

  if (inputs.some((input) => !input) || !registerBtn) {
    console.error("Registration: One or more HTML elements are missing.");
    return;
  }

  // Regex patterns
  const nameRegex = /^[A-Z][a-zA-Z]*$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const specialCharRegex = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?]/;
  const mobileRegex = /^[6-9]\d{9}$/;

  // Show error message
  function showError(input, message) {
    const error = document.getElementById(input.id + "Error");

    if (!error) {
      console.error("Missing error element:", input.id + "Error");
      return;
    }

    error.innerText = message;
    error.classList.remove("hidden");

    input.classList.add("border-red-500");
    input.setAttribute("aria-invalid", "true");
  }

  // Remove error message
  function removeError(input) {
    const error = document.getElementById(input.id + "Error");

    if (!error) return;

    error.innerText = "";
    error.classList.add("hidden");

    input.classList.remove("border-red-500");
    input.removeAttribute("aria-invalid");
  }

  // First Name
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

  // Last Name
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

  // Email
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

  // Create Password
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

  // Confirm Password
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

  // Mobile Number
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

  // Validate all fields
  function validateForm() {
    const results = [
      validateFirstName(),
      validateLastName(),
      validateEmail(),
      validatePassword(),
      validateConfirmPassword(),
      validateMobile(),
    ];

    const isValid = results.every(Boolean);

    if (!isValid) {
      const firstInvalid = inputs.find(
        (input) => input.getAttribute("aria-invalid") === "true",
      );

      if (firstInvalid) {
        firstInvalid.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

        firstInvalid.focus();
      }
    }

    return isValid;
  }

  // Password visibility
  function togglePasswordVisibility(buttonId, inputId) {
    const button = document.getElementById(buttonId);
    const input = document.getElementById(inputId);

    if (!button || !input) return;

    const icon = button.querySelector("i");

    button.addEventListener("click", function () {
      const showPassword = input.type === "password";

      input.type = showPassword ? "text" : "password";

      if (icon) {
        icon.classList.toggle("fa-eye", !showPassword);
        icon.classList.toggle("fa-eye-slash", showPassword);
      }

      button.setAttribute(
        "aria-label",
        showPassword ? "Hide password" : "Show password",
      );
    });
  }

  togglePasswordVisibility("togglePassword", "password");
  togglePasswordVisibility("toggleConfirmPassword", "confirmPassword");

  // Live validation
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

  // Validate when leaving a field
  inputs.forEach((input) => {
    input.addEventListener("blur", function () {
      if (input === firstName) validateFirstName();
      if (input === lastName) validateLastName();
      if (input === email) validateEmail();
      if (input === password) validatePassword();
      if (input === confirmPassword) validateConfirmPassword();
      if (input === mobile) validateMobile();
    });
  });

  // Register Now anchor
  // Registration button
  registerBtn.addEventListener("click", function (event) {
    event.preventDefault();

    if (validateForm()) {
      saveRegistration();
    }
  });

  // Form submission
  registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (validateForm()) {
      saveRegistration();
    }
  });

  // Also support normal form submission
  registrationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (validateForm()) {
      alert("Registration validation successful!");

      // Connect your backend registration API here.
    }
  });

  console.log("Registration validation initialized successfully.");

  function saveRegistration() {
    const users = JSON.parse(localStorage.getItem("eduPredictUsers")) || [];

    const registeredEmail = email.value.trim().toLowerCase();

    // Check whether email is already registered
    const existingUser = users.find((user) => user.email === registeredEmail);

    if (existingUser) {
      showError(email, "This email is already registered.");
      return;
    }

    // Store registration details
    const newUser = {
      firstName: firstName.value.trim(),
      lastName: lastName.value.trim(),
      email: registeredEmail,
      password: password.value,
      mobile: mobile.value.trim(),
      userType: userType.value,
    };

    users.push(newUser);

    localStorage.setItem("eduPredictUsers", JSON.stringify(users));

    alert("Registration successful!");

    // Redirect according to selected user type
    if (newUser.userType === "Student") {
      window.location.href = "overview-dash-std.html";
    } else if (newUser.userType === "Faculty") {
      window.location.href = "overview-dashboard-facqualty.html";
    } else if (newUser.userType === "Admin") {
      window.location.href = "overview-dashboard-admin.html";
    }
  }
}

// Works whether this script loads before or after DOMContentLoaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initRegistrationValidation);
} else {
  initRegistrationValidation();
}
