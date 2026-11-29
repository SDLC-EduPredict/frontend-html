
// =============================================
// VIEW SYLLABUS & ENROL
// OPEN COURSE DETAILS PAGE
// =============================================

// Remove previous click events
const newViewSyllabus = viewSyllabus.cloneNode(true);

viewSyllabus.replaceWith(newViewSyllabus);


// NEW CLICK EVENT

newViewSyllabus.addEventListener("click", function () {

    const selectedCareer =
        finderForm.querySelector('[name="career"]').value;

    const result = recommendations[selectedCareer];

    if (!result) {
        console.error("Course recommendation not found");
        return;
    }


    // CREATE COURSE DETAILS MODAL

    const detailsPage = document.createElement("div");

    detailsPage.id = "courseDetailsPage";

    detailsPage.className = `
        fixed inset-0 z-[10000]
        flex items-center justify-center
        bg-black/60 backdrop-blur-sm
        p-2 sm:p-4
    `;


    // COURSE DETAILS HTML

    detailsPage.innerHTML = `

        <div class="w-full max-w-[420px]
            max-h-[96vh] overflow-y-auto
            bg-[#FFF0F0] rounded-2xl shadow-2xl">

            <!-- BANNER -->

            <div class="relative h-[165px]">

                <img
                    src="https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=900"
                    class="w-full h-full object-cover rounded-t-2xl"
                    alt="Python Programming"
                >

                <span class="absolute top-5 left-4
                    bg-white text-[#171B83]
                    rounded-full px-3 py-1 text-[9px]">

                    🎓 Programming & Backend

                </span>

                <span class="absolute top-5 right-4
                    bg-[#A6D83C] rounded-full
                    px-3 py-1 text-[9px]">

                    ★ Popular Track

                </span>

            </div>


            <div class="p-5">

                <!-- COURSE DETAILS -->

                <div class="flex justify-between gap-2">

                    <span class="text-[9px] text-[#171B83]">
                        Courses / Python-Django-Track
                    </span>

                    <span class="text-[8px] bg-[#A6D83C]
                        rounded-full px-2 py-1">

                        ★ Featured Student Track (Rahul Sen)

                    </span>

                </div>


                <div class="flex justify-between mt-2">

                    <div>

                        <h2 class="font-display text-lg font-bold">
                            Python + Django Track
                        </h2>

                        <p class="text-[8px] text-gray-500 mt-1">
                            12 Weeks • Beginner-Intermediate •
                            ABC Academy Kolkata & Online
                        </p>

                    </div>

                    <div class="text-right">

                        <h3 class="font-bold text-sm">
                            ₹32,000
                        </h3>

                        <p class="text-yellow-500 text-xs">
                            ★ 4.9
                        </p>

                    </div>

                </div>


                <p class="text-[9px] text-gray-500 mt-3">
                    Complete backend engineering bundle combining
                    Python mastery with production Django REST APIs.
                </p>


                <!-- FACULTY MENTOR -->

                <div class="flex items-center justify-between
                    bg-[#F7DCE8] rounded-xl p-3 mt-4">

                    <div class="flex items-center gap-2">

                        <div class="w-9 h-9 rounded-full
                            bg-[#302080] text-white
                            flex items-center justify-center text-xs">
                            PD
                        </div>

                        <div>

                            <p class="text-[8px] text-[#171B83]">
                                Assigned Faculty Mentor
                            </p>

                            <h4 class="text-[9px] font-semibold">
                                Anirban Chatterjee & Shekha Kulkarni
                            </h4>

                            <p class="text-[7px] text-gray-500">
                                Lead Backend Mentors
                            </p>

                        </div>

                    </div>

                    <span class="text-[8px]">
                        🟢 Live Mentorship
                    </span>

                </div>


                <!-- SYLLABUS -->

                <h3 class="font-bold text-[11px] mt-5 mb-3">
                    Week-By-Week Syllabus Modules
                </h3>

                <div class="grid grid-cols-2 gap-4">

                    <div class="flex gap-2 text-[9px]">
                        <b class="bg-[#302080] text-white rounded-full
                            w-5 h-5 flex items-center justify-center shrink-0">1</b>
                        Wk 1–4: Core Python, OOP & Functional Patterns
                    </div>

                    <div class="flex gap-2 text-[9px]">
                        <b class="bg-[#302080] text-white rounded-full
                            w-5 h-5 flex items-center justify-center shrink-0">2</b>
                        Wk 5–7: Django Models, Views, Templates & Auth
                    </div>

                    <div class="flex gap-2 text-[9px]">
                        <b class="bg-[#302080] text-white rounded-full
                            w-5 h-5 flex items-center justify-center shrink-0">3</b>
                        Wk 8–10: REST APIs, PostgreSQL & ML Model Serving
                    </div>

                    <div class="flex gap-2 text-[9px]">
                        <b class="bg-[#302080] text-white rounded-full
                            w-5 h-5 flex items-center justify-center shrink-0">4</b>
                        Wk 11–12: Full Academic Management System Capstone
                    </div>

                </div>


                <!-- LINEAR REGRESSION -->

                <div class="mt-5 bg-gradient-to-br
                    from-[#17113D] to-[#302080]
                    rounded-xl p-3 text-white">

                    <div class="flex justify-between gap-2">

                        <h4 class="text-[8px] text-[#FFD65C]">
                            Linear Regression Evaluation Weights
                        </h4>

                        <span class="text-[7px]">
                            Target: Final Score (/100)
                        </span>

                    </div>

                    <p class="text-[8px] mt-3 leading-relaxed">
                        Your weekly engagement feeds directly into
                        EDU-PREDICT's supervised Linear Regression
                        model to forecast your final score.
                    </p>

                    <div class="grid grid-cols-4 gap-1.5 mt-3">

                        <div class="bg-white/10 rounded p-2 text-center">
                            <p class="text-[7px]">Attendance</p>
                            <p class="text-[7px] text-[#FFD65C]">Min 75% Req.</p>
                        </div>

                        <div class="bg-white/10 rounded p-2 text-center">
                            <p class="text-[7px]">Assignments</p>
                            <p class="text-[7px] text-[#FFD65C]">Weekly Labs</p>
                        </div>

                        <div class="bg-white/10 rounded p-2 text-center">
                            <p class="text-[7px]">Mock Tests</p>
                            <p class="text-[7px] text-[#FFD65C]">Bi-Weekly</p>
                        </div>

                        <div class="bg-white/10 rounded p-2 text-center">
                            <p class="text-[7px]">Practice Hrs</p>
                            <p class="text-[7px] text-[#FFD65C]">6–12 Hrs/Wk</p>
                        </div>

                    </div>

                </div>


                <!-- BUTTONS -->

                <div class="flex gap-3 mt-4">

                    <button id="enrollCourseBtn"
                        class="flex-1 bg-[#302080] text-white
                        rounded-full py-3 text-[9px]">

                        Enrol in Course

                    </button>

                    <button id="closeCourseDetails"
                        class="border border-[#E5CACA]
                        rounded-full px-6 py-3 text-[9px]">

                        Close

                    </button>

                </div>

            </div>

        </div>

    `;


    // SHOW DETAILS PAGE

    document.body.appendChild(detailsPage);

    document.body.style.overflow = "hidden";


    // CLOSE FUNCTION

    function closeDetails() {

        detailsPage.remove();

        document.body.style.overflow = "";

        document.removeEventListener("keydown", escapeHandler);

    }


    // CLOSE BUTTON

    detailsPage.querySelector("#closeCourseDetails")
        .addEventListener("click", closeDetails);


    // BACKGROUND CLICK

    detailsPage.addEventListener("click", function (event) {

        if (event.target === detailsPage) {
            closeDetails();
        }

    });


    // ESCAPE KEY

    function escapeHandler(event) {

        if (event.key === "Escape") {
            closeDetails();
        }

    }

    document.addEventListener("keydown", escapeHandler);


    // ENROL BUTTON

    detailsPage.querySelector("#enrollCourseBtn")
        .addEventListener("click", function () {

            console.log("Selected course:", result.title);

            // Next step: Enrollment page

        });

});
