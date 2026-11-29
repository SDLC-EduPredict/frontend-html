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
