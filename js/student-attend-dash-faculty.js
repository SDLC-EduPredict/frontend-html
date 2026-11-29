document.addEventListener("DOMContentLoaded", () => {
  const editBtn = document.getElementById("editAttendance");
  const saveBtn = document.getElementById("saveAttendance");
  const dateWrapper = document.getElementById("attendanceDateWrapper");
  const dateInput = document.getElementById("attendanceDate");
  const dateText = document.getElementById("attendanceDateText");
  const batchSelect = document.getElementById("attendanceBatch");
  const students = document.getElementById("attendanceStudents");
  const summary = document.getElementById("attendanceSummary");
  const toast = document.getElementById("attendanceToast");
  const toastText = document.getElementById("attendanceToastText");
  const dismissToast = document.getElementById("dismissAttendanceToast");

  if (
    !editBtn ||
    !saveBtn ||
    !dateWrapper ||
    !dateInput ||
    !dateText ||
    !batchSelect ||
    !students ||
    !summary ||
    !toast ||
    !toastText ||
    !dismissToast
  ) {
    console.error("Attendance HTML elements are missing.");
    return;
  }

  const STORAGE_KEY = "facultyAttendanceRecords";

  let isEditing = false;
  let records = {};

  try {
    records = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch (error) {
    console.error("Unable to load attendance:", error);
  }

  // SET INITIAL DISPLAY
  editBtn.style.display = "inline-flex";
  saveBtn.style.display = "none";
  dateWrapper.style.display = "none";
  toast.style.display = "none";

  // GET TODAY'S DATE
  function localDate() {
    const date = new Date();

    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  dateInput.value = localDate();

  // UNIQUE DATE AND BATCH KEY
  function key() {
    return `${batchSelect.value}_${dateInput.value}`;
  }

  // CURRENT RECORD
  function currentRecord() {
    if (!records[key()]) {
      records[key()] = {};
    }

    return records[key()];
  }

  // FORMAT DATE
  function formatDate(value) {
    return new Date(value + "T00:00:00").toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  // UPDATE DATE TEXT
  function updateDate() {
    dateText.textContent = `${formatDate(dateInput.value)} • Mark daily session status`;
  }

  // UPDATE PRESENT SUMMARY
  function updateSummary() {
    const record = currentRecord();
    const rows = [...students.querySelectorAll(".attendance-row")];

    const present = rows.filter((row) => {
      const id = row.children[0].textContent.trim();
      return record[id] === "Present";
    }).length;

    const percentage = rows.length
      ? Math.round((present / rows.length) * 100)
      : 0;

    summary.textContent = `Today: ${percentage}% Present`;
  }

  // RENDER ATTENDANCE
  function render() {
    const record = currentRecord();

    students.querySelectorAll(".attendance-row").forEach((row) => {
      const id = row.children[0].textContent.trim();
      const selectedStatus = record[id];

      row.querySelectorAll("a[data-status]").forEach((link) => {
        const selected = link.dataset.status === selectedStatus;
        const shouldHide = Boolean(selectedStatus) && !selected && !isEditing;

        link.classList.toggle("selected", selected);

        // Use display instead of Tailwind hidden
        link.style.display = shouldHide ? "none" : "inline-flex";

        link.setAttribute("aria-disabled", String(!isEditing));
        link.setAttribute("tabindex", isEditing ? "0" : "-1");
      });
    });

    updateSummary();
  }

  // EDIT ATTENDANCE
  editBtn.addEventListener("click", (event) => {
    event.preventDefault();

    isEditing = true;

    editBtn.style.display = "none";
    saveBtn.style.display = "inline-flex";
    dateWrapper.style.display = "block";

    render();
  });

  // SELECT PRESENT / LATE / ABSENT
  students.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-status]");

    if (!link || !students.contains(link)) return;

    event.preventDefault();

    if (!isEditing) return;

    const row = link.closest(".attendance-row");
    if (!row) return;

    const id = row.children[0].textContent.trim();
    const status = link.dataset.status;
    const record = currentRecord();

    if (record[id] === status) {
      delete record[id];
    } else {
      record[id] = status;
    }

    render();
  });

  // CHANGE DATE
  dateInput.addEventListener("change", () => {
    if (!dateInput.value) return;

    updateDate();
    render();
  });

  // CHANGE BATCH
  batchSelect.addEventListener("change", () => {
    render();
  });

  // SAVE ATTENDANCE
  saveBtn.addEventListener("click", (event) => {
    event.preventDefault();

    const record = currentRecord();
    const rows = [...students.querySelectorAll(".attendance-row")];

    const allMarked = rows.every((row) => {
      const id = row.children[0].textContent.trim();
      return Boolean(record[id]);
    });

    if (!allMarked) {
      alert("Please mark attendance for every student before saving.");
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (error) {
      console.error("Unable to save attendance:", error);
      alert("Attendance could not be saved in this browser.");
      return;
    }

    // EXIT EDIT MODE
    isEditing = false;

    // HIDE BOTH BUTTONS
    editBtn.style.display = "inline-flex";
    saveBtn.style.display = "none";

    // HIDE DATE PICKER
    dateWrapper.style.display = "none";

    // SHOW ONLY SELECTED STATUS
    render();

    // SHOW SUCCESS MESSAGE ABOVE ATTENDANCE CARD
    toastText.textContent = `Attendance Saved For ${batchSelect.value} (${formatDate(dateInput.value)}).`;

    toast.style.display = "flex";

    
  });

  // DISMISS SUCCESS MESSAGE
  dismissToast.addEventListener("click", (event) => {
    event.preventDefault();
    toast.style.display = "none";
  });

  // INITIAL DISPLAY
  updateDate();
  render();
});









