const facultyModal = document.getElementById("facultyModal");

const profileDetails = document.getElementById("profileDetails");
const requestSuccess = document.getElementById("requestSuccess");

const profileButtons = document.querySelectorAll(".profile-trigger");

const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalExperience = document.getElementById("modalExperience");
const modalSubject = document.getElementById("modalSubject");
const modalQualification = document.getElementById("modalQualification");
const modalBio = document.getElementById("modalBio");

const modalCourseTag = document.getElementById("modalCourseTag");
const modalCourseOne = document.getElementById("modalCourseOne");
const modalCourseTwo = document.getElementById("modalCourseTwo");

const requestSession = document.getElementById("requestSession");

const modalCross = document.getElementById("modalCross");
const closeModal = document.getElementById("closeModal");
const successClose = document.getElementById("successClose");

// OPEN PROFILE
profileButtons.forEach((button) => {
  button.addEventListener("click", function (event) {
    event.preventDefault();

    modalName.textContent = this.dataset.name;
    modalExperience.textContent = this.dataset.experience;
    modalSubject.textContent = this.dataset.subject;
    modalQualification.textContent = this.dataset.qualification;
    modalBio.textContent = this.dataset.bio;

    modalImage.src = this.dataset.image;
    modalImage.alt = this.dataset.name;

    modalCourseTag.textContent = this.dataset.courseOne;
    modalCourseOne.textContent = this.dataset.courseOne;

    if (this.dataset.courseTwo) {
      modalCourseTwo.textContent = this.dataset.courseTwo;
      modalCourseTwo.classList.remove("hidden");
    } else {
      modalCourseTwo.classList.add("hidden");
    }

    // Show profile details
    profileDetails.classList.remove("hidden");
    requestSuccess.classList.add("hidden");

    facultyModal.classList.remove("hidden");
    facultyModal.classList.add("flex");

    document.body.classList.add("overflow-hidden");
  });
});

// REQUEST SESSION
requestSession.addEventListener("click", function () {
  profileDetails.classList.add("hidden");
  requestSuccess.classList.remove("hidden");
});

// X BUTTON: RETURN TO PROFILE DETAILS
modalCross.addEventListener("click", function () {
  if (!requestSuccess.classList.contains("hidden")) {
    requestSuccess.classList.add("hidden");
    profileDetails.classList.remove("hidden");
  } else {
    closeFacultyModal();
  }
});

// CLOSE MODAL
function closeFacultyModal() {
  facultyModal.classList.add("hidden");
  facultyModal.classList.remove("flex");

  document.body.classList.remove("overflow-hidden");

  profileDetails.classList.remove("hidden");
  requestSuccess.classList.add("hidden");
}

// CLOSE BUTTONS
closeModal.addEventListener("click", closeFacultyModal);

successClose.addEventListener("click", closeFacultyModal);

// CLICK OUTSIDE MODAL
facultyModal.addEventListener("click", function (event) {
  if (event.target === facultyModal) {
    closeFacultyModal();
  }
});

// ESCAPE KEY
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !facultyModal.classList.contains("hidden")) {
    closeFacultyModal();
  }
});
