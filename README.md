# EDU-PREDICT

EDU-PREDICT is an academic learning-platform website concept focused on helping students, faculty, and administrators follow academic progress. Its central product idea is a machine-learning-based predictor that estimates a student's final score from academic information.

This repository contains the website interface and its front-end interactions. The supplied source demonstrates the user-facing workflow, dashboards, academic operations, and responsive layouts. It should be treated as a **front-end workflow demonstration**, not as a complete production learning-management system or a verified machine-learning deployment.

## Contents

- [Project overview](#project-overview)
- [User roles and access](#user-roles-and-access)
- [Website workflow](#website-workflow)
- [Features represented in the source](#features-represented-in-the-source)
- [Machine-learning score prediction](#machine-learning-score-prediction)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Run locally](#run-locally)
- [Build CSS](#build-css)
- [Current implementation boundaries](#current-implementation-boundaries)
- [Deployment notes](#deployment-notes)
- [Future integration checklist](#future-integration-checklist)

## Project overview

The goal of EDU-PREDICT is to make academic progress easier to understand and act on.

At a high level, the intended workflow is:

1. A student joins a course or batch and participates in learning activities.
2. Faculty members manage batches, publish assignments, record attendance, and assess submissions.
3. Academic information such as attendance, assignment performance, and assessment results can be used by a machine-learning model to estimate a student's final score.
4. Students review their academic progress and prediction; faculty and administrators use academic dashboards to support teaching and operational decisions.
5. Administrative users manage courses, enrolments, faculty, and approval workflows.

The score prediction is intended to be an estimate to support academic planning. It should not be presented as a guaranteed final result or replace official grading.

## User roles and access

The product concept describes four user types. The pages supplied in this archive show student, faculty, and admin dashboard experiences. A separate superadmin interface and a working authentication/authorization service are **not present in the supplied source**.

| Role | Intended responsibility | Evidence in the supplied interface |
|---|---|---|
| Student | View personal learning progress, courses, attendance, assignments, assessment results, and the ML score predictor. | `overview-dash-std.html` |
| Faculty | Manage assigned batches, review student submissions, publish assignments, record attendance, update grades, and monitor course progress. | `overview-dashboard-facqualty.html`, `my-batches-dash-faculty.html`, `student-attend-dash-faculty.html`, `assignment-dash-faculty.html` |
| Admin | Oversee academic operations such as courses, enrolments, faculty, attendance/batches, and pending approvals. | `overview-dashboard-admin.html` |
| Superadmin | Intended highest-level platform role for platform-wide configuration and oversight, including management of admins and global access policies. | Not implemented or demonstrated in the supplied archive; this is a product-level role only. |

### Permission model to implement in a production application

The following is a recommended access boundary for the described product, not a claim that server-side role enforcement already exists:

- **Student:** read only their own profile, enrolled courses, attendance, assignments, grades, and prediction.
- **Faculty:** access only assigned courses/batches and the students in those batches; create assignments, record attendance, and assess submissions.
- **Admin:** manage institute-level courses, batches, enrolments, faculty records, and approval workflows.
- **Superadmin:** manage platform-wide tenants/institutions, admin accounts, global settings, and role policies.

Permissions must be checked by the backend/API for every protected operation. Hiding a menu item in the browser is not sufficient authorization.

## Website workflow

### 1. Public website and discovery

The public-facing pages introduce the EDU-PREDICT learning platform and provide routes to explore courses, faculty, and contact information.

- `index.html` — homepage and platform introduction.
- `course.html` — course listing and discovery interface.
- `faculty.html` — faculty profiles and profile/session interaction.
- `contact.html` — contact form and enquiry validation.

The public navigation also links to registration and login.

### 2. Registration and login

- `register.html` presents a registration form with user type, first name, last name, email, password, confirm password, and mobile number.
- `login-Page.html` presents the login form.
- `js/script.js` contains front-end validation and password visibility interactions.

The supplied source does not include a backend authentication provider, account persistence, password hashing, email verification, or server-side role assignment. The forms should therefore be considered interface demonstrations until connected to a secure authentication service.

### 3. Student workflow

The student dashboard (`overview-dash-std.html`) presents a sample learner workspace.

The visible dashboard includes:

- Course and learning progress.
- Attendance percentage and attended-session count.
- Assignments due and assignment status.
- Average assessment score and recent assessment results.
- Enrolled program and mentor information.
- Current module and upcoming learning activity.
- Navigation entries for the overview, courses, attendance, assignments/results, ML score predictor, notifications, and profile.

**Typical student journey:**

1. Sign in as a student.
2. Open the student overview dashboard.
3. Review course progress and attendance.
4. Check upcoming assignments and assessment results.
5. Open the ML Score Predictor area to review an estimated final score when the prediction service is connected.
6. Use the displayed academic information to identify areas that need attention.

The student dashboard contains sample/demo content. The archive does not include a student-specific API or a live prediction calculation.

### 4. Faculty workflow

The faculty experience is represented by multiple pages:

- `overview-dashboard-facqualty.html` — faculty overview.
- `my-batches-dash-faculty.html` — courses, batches, and syllabus progress.
- `student-attend-dash-faculty.html` — attendance management.
- `assignment-dash-faculty.html` — published assignments and submission queue.

Faculty dashboard capabilities represented in the interface include:

- Summary of assigned courses and active batches.
- Enrolled-student and attendance summaries.
- Grading queue and recent student submissions.
- Teaching schedule.
- Batch syllabus progress.
- Assignment creation using a modal form.
- Student submission review and grade entry.
- Attendance marking for students in a selected batch and date.

`js/student-attend-dash-faculty.js` saves attendance records in browser `localStorage` under the key `facultyAttendanceRecords`. This is local browser storage for the demonstration, not shared server storage.

The faculty dashboard JavaScript also contains front-end interactions for opening/closing modals and entering assignment/grade information. These interactions do not establish a persistent central academic record unless a backend is added.

### 5. Admin workflow

`overview-dashboard-admin.html` presents an institute-level academic operations dashboard.

The visible interface includes:

- Student, course, faculty, and approval summary cards.
- Course enrolment and seat-utilization information.
- Course catalog entries and assigned program leads.
- Pending approval examples, such as syllabus updates, scholarship verification, and mentor onboarding.
- Recent platform activity.

This page demonstrates the admin dashboard layout and operational workflow. The supplied archive does not include a complete admin API or a backend approval engine.

### 6. Superadmin workflow

The product description includes a superadmin role, with superadmin HTML page & JavaScript module.

For a complete product, a superadmin area provides platform-wide institution/tenant management, admin account management, global configuration, audit logs, and role-policy management.

## Features represented in the source

| Area | What the supplied source demonstrates |
|---|---|
| Public pages | Homepage, course listing, faculty profiles, contact page |
| Responsive navigation | Desktop navigation and mobile menu interactions |
| Registration UI | User type and personal/account fields with client-side validation |
| Login UI | Email/password form validation and password visibility control |
| Student dashboard | Course progress, attendance, assignments, results, and predictor navigation |
| Faculty dashboard | Course/batch summaries, schedule, grading queue, and assignment workflow |
| Batch management | Syllabus/module progress display for faculty batches |
| Attendance | Present/late/absent selection, date and batch selection, summary, and local browser persistence |
| Assignment workflow | Assignment creation interface and submission overview |
| Grade workflow | Grade modal with marks and faculty feedback fields |
| Admin dashboard | Course/enrolment/faculty summaries and approval/activity panels |
| Contact page | Contact form with client-side validation |

## Machine-learning score prediction

The platform concept centres on predicting a student's final score using a machine-learning-based algorithm.

A production prediction flow would typically look like this:

1. **Collect academic inputs:** attendance, assignment marks, quiz/lab results, assessment history, course/batch context, and other approved academic indicators.
2. **Validate and prepare data:** check missing values, valid ranges, consistent student/course identifiers, and data quality.
3. **Prepare model features:** transform the approved inputs into the feature format expected by the trained model.
4. **Run inference:** send the feature vector to a secured prediction service hosting the trained model.
5. **Return the estimate:** return the predicted final score, model/version metadata, and (if supported) a confidence or uncertainty range.
6. **Display responsibly:** show the estimate in the student's predictor view and relevant staff dashboards, with a clear note that it is an estimate rather than an official grade.
7. **Monitor and retrain:** evaluate prediction error and model fairness over time; retrain only with governed, authorized academic data.

**Important implementation note:** the uploaded project archive contains dashboard labels/navigation for an “ML Score Predictor”, but it does not contain a trained model, model inference code, feature pipeline, prediction API, or a demonstrated score-prediction calculation. Therefore this README describes the intended ML workflow, not a claim that the model is already integrated or running.

## Technology stack

### Verified in the supplied archive

- HTML pages for the public website and role dashboards.
- Tailwind CSS v4 via `@tailwindcss/cli` and `tailwindcss` in `package.json`.
- Custom CSS in `src/input.css`, including font-face declarations and reusable `.container`, `.row`, `.col`, and `.col-50` classes.
- Vanilla JavaScript modules in `js/` for navigation, validation, faculty interactions, dashboard controls, and attendance.
- Local image and font assets under `assets/` and `font/`.

### React note

The project brief describes the deployed product as React-based. However, **the uploaded archive itself is not a React application**: it contains standalone `.html` pages and vanilla JavaScript, and its `package.json` lists only Tailwind dependencies. It does not include React, React DOM, Vite, a React entry point, or React components.

If this archive is the source intended for deployment, the current implementation should be described as an HTML/Tailwind/JavaScript front end. If there is a separate React version, its source should be added before documenting React as the implementation framework.

## Project structure

```text
EDU-PREDICT/
├── assets/
│   ├── contact_img/
│   ├── course/
│   ├── faculty_img/
│   ├── homepage/
│   ├── overview-dash-std-img/
│   └── overview-dashboard-admin/
├── font/
├── js/
│   ├── contact.js
│   ├── faculty-page.js
│   ├── my-batches-dash-faculty.js
│   ├── overview-dash-std.js
│   ├── overview-dashboard-admin.js
│   ├── overview-dashboard-facqualty.js
│   ├── script.js
│   └── student-attend-dash-faculty.js
├── output/
│   └── style.css
├── src/
│   ├── input.css
│   └── output.css
├── assignment-dash-faculty.html
├── contact.html
├── course.html
├── faculty.html
├── index.html
├── login-Page.html
├── my-batches-dash-faculty.html
├── overview-dashboard-admin.html
├── overview-dashboard-facqualty.html
├── overview-dash-std.html
├── register.html
├── student-attend-dash-faculty.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Run locally

### Requirements

- Node.js and npm (for the Tailwind CLI build).
- A modern browser.

### Install dependencies

```bash
npm install
```

### Open the website

The supplied archive does not define a React/Vite development script. You can serve the project root with a simple static HTTP server. For example, if you have the `serve` package available:

```bash
npx serve .
```

Then open the local URL printed by the server and navigate to `index.html`.

You can also use the Live Server extension in Visual Studio Code.

## Build CSS

The project includes Tailwind CSS v4 and `src/input.css` as the source stylesheet. To generate the stylesheet referenced by the HTML pages:

```bash
npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css
```

For development with automatic rebuilds:

```bash
npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch
```

The HTML pages link to `./src/output.css`, so make sure that file exists and is up to date before previewing or deploying.


## Deployment notes

The supplied files are static front-end assets and can be hosted on a static web host after building the Tailwind stylesheet. Configure the host to publish the project root (or the selected build output directory), and verify that relative asset paths remain valid.

For a production EDU-PREDICT deployment, the front end should connect to secure backend services for:

- Identity, login, sessions, and role-based authorization.
- Student, faculty, admin, and superadmin account management.
- Courses, batches, enrolments, attendance, assignments, submissions, and grades.
- Academic data storage and audit history.
- ML model inference and prediction history.

Do not put database credentials, API secrets, private keys, or environment-specific credentials in the browser bundle or commit them to Git.

## Future integration checklist

- [ ] Confirm whether the target deployment is this HTML/Tailwind project or a separate React application.
- [ ] Implement backend authentication and server-enforced role permissions.
- [ ] Add a dedicated superadmin dashboard and platform-level authorization.
- [ ] Connect student, faculty, and admin dashboards to live APIs.
- [ ] Persist attendance, assignments, submissions, grades, and approvals in a database.
- [ ] Implement and validate the ML feature pipeline and trained model.
- [ ] Add a secure prediction API and display prediction metadata/limitations.
- [ ] Add model monitoring, bias evaluation, and retraining governance.
- [ ] Complete missing navigation routes and end-to-end tests.
- [ ] Add production environment configuration, logging, backups, and security review.

---

EDU-PREDICT is intended to support better academic visibility and informed student guidance through data-driven score estimation.
