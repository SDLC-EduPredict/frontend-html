document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");

  const fullName = document.getElementById("fullName");
  const emailAddress = document.getElementById("emailAddress");
  const phoneNumber = document.getElementById("phoneNumber");
  const interestedTrack = document.getElementById("interestedTrack");
  const sendMessageBtn = document.getElementById("sendMessageBtn");

  // Regex validation
  const nameRegex = /^[A-Z][a-z]+ [A-Z][a-z]+$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\d{10}$/;

  // Create error messages automatically
  function createError(input, errorId) {
    let error = document.getElementById(errorId);

    if (!error) {
      error = document.createElement("p");
      error.id = errorId;
      error.className =
        "hidden pt-[5px] font-['robo'] text-[12px] text-red-600";

      input.insertAdjacentElement("afterend", error);
    }

    return error;
  }

  const nameError = createError(fullName, "nameError");
  const emailError = createError(emailAddress, "emailError");
  const phoneError = createError(phoneNumber, "phoneError");
  const trackError = createError(interestedTrack, "trackError");

  // Show error
  function showError(input, errorElement, message) {
    errorElement.innerText = message;
    errorElement.classList.remove("hidden");
    input.classList.add("border-red-500");
  }

  // Hide error
  function hideError(input, errorElement) {
    errorElement.innerText = "";
    errorElement.classList.add("hidden");
    input.classList.remove("border-red-500");
  }

  // Remove errors while typing
  fullName.addEventListener("input", function () {
    hideError(fullName, nameError);
  });

  emailAddress.addEventListener("input", function () {
    hideError(emailAddress, emailError);
  });

  phoneNumber.addEventListener("input", function () {
    hideError(phoneNumber, phoneError);
  });

  interestedTrack.addEventListener("change", function () {
    hideError(interestedTrack, trackError);
  });

  // Send Message click event
  sendMessageBtn.addEventListener("click", function (event) {
    event.preventDefault();

    // Hide all previous errors
    hideError(fullName, nameError);
    hideError(emailAddress, emailError);
    hideError(phoneNumber, phoneError);
    hideError(interestedTrack, trackError);

    let isValid = true;
    let firstInvalidField = null;

    // Full Name validation
    if (fullName.value.trim() === "") {
      showError(fullName, nameError, "Please enter your full name.");
      isValid = false;
      firstInvalidField = firstInvalidField || fullName;
    } else if (!nameRegex.test(fullName.value.trim())) {
      showError(
        fullName,
        nameError,
        "Enter a valid full name. Example: Soumyajit Dutta.",
      );
      isValid = false;
      firstInvalidField = firstInvalidField || fullName;
    }

    // Email validation
    if (emailAddress.value.trim() === "") {
      showError(emailAddress, emailError, "Please enter your email address.");
      isValid = false;
      firstInvalidField = firstInvalidField || emailAddress;
    } else if (!emailRegex.test(emailAddress.value.trim())) {
      showError(
        emailAddress,
        emailError,
        "Please enter a valid email address.",
      );
      isValid = false;
      firstInvalidField = firstInvalidField || emailAddress;
    }

    // Phone validation
    if (phoneNumber.value.trim() === "") {
      showError(phoneNumber, phoneError, "Please enter your phone number.");
      isValid = false;
      firstInvalidField = firstInvalidField || phoneNumber;
    } else if (!phoneRegex.test(phoneNumber.value.trim())) {
      showError(
        phoneNumber,
        phoneError,
        "Please enter exactly 10 digits. Only numbers are allowed.",
      );
      isValid = false;
      firstInvalidField = firstInvalidField || phoneNumber;
    }

    // Interested Track validation
    if (interestedTrack.value === "") {
      showError(
        interestedTrack,
        trackError,
        "Please select your interested track.",
      );
      isValid = false;
      firstInvalidField = firstInvalidField || interestedTrack;
    }

    // Focus first invalid field
    if (!isValid) {
      firstInvalidField.focus();
      return;
    }

    // Success alert
    alert("Thank you! Your message has been submitted successfully.");

    contactForm.reset();
  });
});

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
