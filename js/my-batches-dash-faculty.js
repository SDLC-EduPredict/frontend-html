document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const menuBtn = document.getElementById("menuBtn");
  const closeSidebar = document.getElementById("closeSidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");

  if (!sidebar || !menuBtn || !closeSidebar || !sidebarOverlay) return;

  // OPEN SIDEBAR
  function openSidebar() {
    if (window.innerWidth >= 768) return;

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

  // INITIAL RESPONSIVE STATE
  function updateSidebar() {
    if (window.innerWidth >= 768) {
      sidebar.classList.remove("-translate-x-full");
      sidebarOverlay.classList.add("hidden");
      menuBtn.classList.remove("invisible");
      document.body.classList.remove("overflow-hidden");
    } else {
      hideSidebar();
    }
  }

  menuBtn.addEventListener("click", openSidebar);
  closeSidebar.addEventListener("click", hideSidebar);
  sidebarOverlay.addEventListener("click", hideSidebar);

  // CLOSE AFTER NAVIGATION CLICK ON MOBILE
  sidebar.querySelectorAll(".nav_link").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 768) {
        hideSidebar();
      }
    });
  });

  // CLOSE WITH ESCAPE
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      hideSidebar();
    }
  });

  window.addEventListener("resize", updateSidebar);

  updateSidebar();

  // ACTIVE NAVIGATION LINK
  const navLinks = sidebar.querySelectorAll(".nav_link");

  const currentPage =
    window.location.pathname.split("/").pop() || "faculty-dashboard.html";

  let activeLinkFound = false;

  navLinks.forEach((link) => {
    link.classList.remove("bg-[#151B73]", "text-white");
    link.removeAttribute("aria-current");

    if (link.getAttribute("href") === currentPage) {
      link.classList.add("bg-[#151B73]", "text-white");
      link.setAttribute("aria-current", "page");
      activeLinkFound = true;
    }
  });

  if (!activeLinkFound && navLinks.length > 0) {
    navLinks[0].classList.add("bg-[#151B73]", "text-white");
    navLinks[0].setAttribute("aria-current", "page");
  }
});
