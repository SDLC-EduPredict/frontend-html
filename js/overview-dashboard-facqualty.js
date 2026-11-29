const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const closeSidebar = document.getElementById("closeSidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

// OPEN SIDEBAR
function openSidebar() {
  sidebar.classList.remove("-translate-x-full");
  sidebarOverlay.classList.remove("hidden");

  menuBtn.classList.add("invisible");

  document.body.classList.add("overflow-hidden");
}

// CLOSE SIDEBAR
function hideSidebar() {
  sidebar.classList.add("-translate-x-full");
  sidebarOverlay.classList.add("hidden");

  menuBtn.classList.remove("invisible");

  document.body.classList.remove("overflow-hidden");
}

// OPEN USING MENU BUTTON
menuBtn.addEventListener("click", openSidebar);

// CLOSE USING CROSS BUTTON
closeSidebar.addEventListener("click", hideSidebar);

// CLOSE USING OVERLAY
sidebarOverlay.addEventListener("click", hideSidebar);

// CLOSE AFTER NAVIGATION CLICK ON MOBILE
sidebar.querySelectorAll(".nav_link").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 768) {
      hideSidebar();
    }
  });
});

// CLOSE USING ESCAPE
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hideSidebar();
  }
});

// RESPONSIVE SIDEBAR
window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) {
    sidebar.classList.remove("-translate-x-full");
    sidebarOverlay.classList.add("hidden");
    menuBtn.classList.remove("invisible");
    document.body.classList.remove("overflow-hidden");
  } else {
    hideSidebar();
  }
});

// ACTIVE NAVIGATION LINK
const navLinks = sidebar.querySelectorAll(".nav_link");

const currentPage =
  window.location.pathname.split("/").pop() || "faculty-dashboard.html";

let activeLinkFound = false;

navLinks.forEach((link) => {
  link.classList.remove("bg-[#151B73]", "text-white");
  link.removeAttribute("aria-current");

  const linkPage = link.getAttribute("href");

  if (linkPage === currentPage) {
    link.classList.add("bg-[#151B73]", "text-white");
    link.setAttribute("aria-current", "page");

    activeLinkFound = true;
  }
});

// DEFAULT ACTIVE LINK
if (!activeLinkFound && navLinks.length > 0) {
  navLinks[0].classList.add("bg-[#151B73]", "text-white");
  navLinks[0].setAttribute("aria-current", "page");
}

// Asssignment popup-functionality for overview dashboard

// GET ELEMENTS
const assignmentModal = document.getElementById("assignmentModal");

const openAssignmentModal = document.getElementById("openAssignmentModal");

const closeAssignmentModal = document.getElementById("closeAssignmentModal");

const cancelAssignment = document.getElementById("cancelAssignment");

const publishAssignment = document.getElementById("publishAssignment");

const assignmentForm = document.getElementById("assignmentForm");

// OPEN MODAL
openAssignmentModal.addEventListener("click", (e) => {
  e.preventDefault();

  assignmentModal.classList.remove("hidden");
  assignmentModal.classList.add("flex");
});

// CLOSE MODAL FUNCTION
function closeModal() {
  assignmentModal.classList.add("hidden");
  assignmentModal.classList.remove("flex");
}

// CROSS BUTTON
closeAssignmentModal.addEventListener("click", closeModal);

// CANCEL BUTTON
cancelAssignment.addEventListener("click", (e) => {
  e.preventDefault();
  closeModal();
});

// PUBLISH ASSIGNMENT
publishAssignment.addEventListener("click", (e) => {
  e.preventDefault();

  // CHECK REQUIRED FIELDS
  if (!assignmentForm.checkValidity()) {
    assignmentForm.reportValidity();
    return;
  }

  // CHANGE BUTTON COLOR TO GREEN
  publishAssignment.classList.remove("bg-[#151B73]");
  publishAssignment.classList.add("bg-green-600");

  // CLOSE POPUP AFTER 300MS
  setTimeout(() => {
    closeModal();

    // RESET FORM
    assignmentForm.reset();

    // RESTORE ORIGINAL BUTTON COLOR
    publishAssignment.classList.remove("bg-green-600");
    publishAssignment.classList.add("bg-[#151B73]");
  }, 300);
});

// CLICK OUTSIDE TO CLOSE
assignmentModal.addEventListener("click", (e) => {
  if (e.target === assignmentModal) {
    closeModal();
  }
});

// ESCAPE KEY TO CLOSE
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !assignmentModal.classList.contains("hidden")) {
    closeModal();
  }
});

// submission 2 grade popup sms

// GET MODAL ELEMENTS
const gradeModal = document.getElementById("gradeModal");

const gradeTriggers = document.querySelectorAll(".grade-trigger");

const closeGradeModal = document.getElementById("closeGradeModal");

const cancelGrade = document.getElementById("cancelGrade");

const saveGrade = document.getElementById("saveGrade");

const gradeForm = document.getElementById("gradeForm");

// OPEN GRADE MODAL
gradeTriggers.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    gradeModal.classList.remove("hidden");
    gradeModal.classList.add("flex");
  });
});

// CLOSE MODAL FUNCTION
function closeGradePopup() {
  gradeModal.classList.add("hidden");
  gradeModal.classList.remove("flex");
}

// CLOSE CROSS BUTTON
closeGradeModal.addEventListener("click", (e) => {
  e.preventDefault();
  closeGradePopup();
});

// CANCEL BUTTON
cancelGrade.addEventListener("click", (e) => {
  e.preventDefault();
  closeGradePopup();
});

// SAVE GRADE BUTTON
saveGrade.addEventListener("click", (e) => {
  e.preventDefault();

  // CHECK FORM VALIDATION
  if (!gradeForm.checkValidity()) {
    gradeForm.reportValidity();
    return;
  }

  // CHECK MARKS RANGE
  const marks = Number(document.getElementById("marksAwarded").value);

  if (marks < 0 || marks > 100) {
    document.getElementById("marksAwarded").reportValidity();
    return;
  }

  // CHANGE BUTTON COLOR TO GREEN
  saveGrade.classList.remove("bg-[#151B73]");
  saveGrade.classList.add("bg-green-600");

  // CLOSE POPUP
  setTimeout(() => {
    closeGradePopup();

    // RESTORE BUTTON COLOR
    saveGrade.classList.remove("bg-green-600");
    saveGrade.classList.add("bg-[#151B73]");

    // RESET FORM
    gradeForm.reset();
  }, 400);
});

// CLICK OUTSIDE TO CLOSE
gradeModal.addEventListener("click", (e) => {
  if (e.target === gradeModal) {
    closeGradePopup();
  }
});

// ESCAPE KEY TO CLOSE
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !gradeModal.classList.contains("hidden")) {
    closeGradePopup();
  }
});
