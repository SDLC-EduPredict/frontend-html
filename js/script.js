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

document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");

  if (!loginForm) return;

  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");

  const togglePassword = document.getElementById("togglePassword");
  const eyeIcon = document.getElementById("eyeIcon");

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Show error
  function showError(input, errorElement, message) {
    errorElement.textContent = message;
    errorElement.classList.remove("hidden");
    input.classList.add("!border-red-500");
  }

  // Remove error
  function removeError(input, errorElement) {
    errorElement.textContent = "";
    errorElement.classList.add("hidden");
    input.classList.remove("!border-red-500");
  }

  // Email validation
  function validateEmail() {
    const email = emailInput.value.trim();

    if (email === "") {
      showError(emailInput, emailError, "Email is required.");
      return false;
    }

    if (!emailRegex.test(email)) {
      showError(emailInput, emailError, "Enter a valid email address.");
      return false;
    }

    removeError(emailInput, emailError);
    return true;
  }

  // Password validation
  function validatePassword() {
    if (passwordInput.value.trim() === "") {
      showError(passwordInput, passwordError, "Password is required.");
      return false;
    }

    removeError(passwordInput, passwordError);
    return true;
  }

  // Show / hide password
  if (togglePassword) {
    togglePassword.addEventListener("click", function () {
      const isPassword = passwordInput.type === "password";

      passwordInput.type = isPassword ? "text" : "password";

      if (eyeIcon) {
        eyeIcon.classList.toggle("fa-eye", !isPassword);
        eyeIcon.classList.toggle("fa-eye-slash", isPassword);
      }

      togglePassword.setAttribute("aria-pressed", String(isPassword));

      togglePassword.setAttribute(
        "aria-label",
        isPassword ? "Hide password" : "Show password",
      );
    });
  }

  // Login form submission
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const emailValid = validateEmail();
    const passwordValid = validatePassword();

    if (!emailValid || !passwordValid) {
      return;
    }

    // Get registered users
    const users = JSON.parse(localStorage.getItem("eduPredictUsers") || "[]");

    const enteredEmail = emailInput.value.trim().toLowerCase();
    const enteredPassword = passwordInput.value;

    // Find matching registered user
    const loggedInUser = users.find(function (user) {
      return user.email === enteredEmail && user.password === enteredPassword;
    });

    if (!loggedInUser) {
      showError(
        passwordInput,
        passwordError,
        "Invalid email or password. Please check your details.",
      );
      return;
    }

    // Save current logged-in user
    localStorage.setItem(
      "eduPredictLoggedInUser",
      JSON.stringify(loggedInUser),
    );

    // Redirect according to registered role
    if (loggedInUser.userType === "Student") {
      window.location.href = "overview-dash-std.html";
    } else if (loggedInUser.userType === "Faculty") {
      window.location.href = "overview-dashboard-facqualty.html";
    } else if (loggedInUser.userType === "Admin") {
      window.location.href = "overview-dashboard-admin.html";
    } else {
      alert("User role not recognized.");
    }
  });

  // Live validation
  emailInput.addEventListener("input", function () {
    validateEmail();
  });

  passwordInput.addEventListener("input", function () {
    validatePassword();
  });
});
