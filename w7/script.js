// ----------------- FIREBASE INIT -----------------
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
  push,
  onValue,
  update,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBwyhx9fIArBToZWMv5AXJqERcUd3VXs4E",
  authDomain: "form-771c3.firebaseapp.com",
  databaseURL: "https://form-771c3-default-rtdb.firebaseio.com",
  projectId: "form-771c3",
  storageBucket: "form-771c3.firebasestorage.app",
  messagingSenderId: "318423222522",
  appId: "1:318423222522:web:41090ae7613500aaaba143",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const enrollRef = ref(db, "enrollments");
console.log("Firebase connected:", db);


const DEMO_USERNAME = "student";
const DEMO_PASSWORD = "1234";


const courses = [
  {
    id: 1,
    title: "HTML & CSS Basics",
    description:
      "Learn how to structure and style beautiful web pages from scratch.",
    category: "Web",
    icon: "🌐",
    lessons: [
      { title: "Introduction to HTML", duration: "15 min" },
      { title: "HTML Tags and Elements", duration: "20 min" },
      { title: "CSS Fundamentals", duration: "25 min" },
      { title: "Styling with Classes", duration: "30 min" },
      { title: "Responsive Design Basics", duration: "35 min" },
    ],
    notes: `<h3>Course Overview</h3>
            <p>This course covers the fundamentals of web development. You'll learn how to create structured HTML documents and style them beautifully with CSS.</p>
            <h4>What You'll Learn:</h4>
            <ul>
                <li>HTML document structure and semantic tags</li>
                <li>CSS selectors, properties, and values</li>
                <li>Box model and layout techniques</li>
                <li>Responsive design principles</li>
            </ul>`,
  },
  {
    id: 2,
    title: "JavaScript for Beginners",
    description: "Master the fundamentals of programming with JavaScript.",
    category: "Programming",
    icon: "⚡",
    lessons: [
      { title: "JavaScript Basics", duration: "20 min" },
      { title: "Variables and Data Types", duration: "25 min" },
      { title: "Functions and Scope", duration: "30 min" },
      { title: "Arrays and Objects", duration: "35 min" },
      { title: "DOM Manipulation", duration: "40 min" },
    ],
    notes: `<h3>Course Overview</h3>
            <p>Learn JavaScript, the language that powers the web. From basic syntax to DOM manipulation.</p>
            <h4>What You'll Learn:</h4>
            <ul>
                <li>JavaScript syntax and fundamentals</li>
                <li>Working with functions and scope</li>
                <li>Manipulating web pages with JavaScript</li>
                <li>Event handling and user interactions</li>
            </ul>`,
  },
  {
    id: 3,
    title: "Cybersecurity Basics",
    description:
      "Learn fundamental security concepts to protect digital assets.",
    category: "Security",
    icon: "🔒",
    lessons: [
      { title: "Introduction to Cybersecurity", duration: "15 min" },
      { title: "CIA Triad Explained", duration: "20 min" },
      { title: "Common Threats & Attacks", duration: "25 min" },
      { title: "Password Security", duration: "20 min" },
      { title: "Best Security Practices", duration: "30 min" },
    ],
    notes: `<h3>Course Overview</h3>
            <p>Understand the fundamentals of cybersecurity and learn how to protect yourself and organizations from digital threats.</p>
            <h4>What You'll Learn:</h4>
            <ul>
                <li>Core security principles (CIA Triad)</li>
                <li>Common cyber threats and attacks</li>
                <li>Security best practices</li>
                <li>Risk management basics</li>
            </ul>`,
  },
  {
    id: 4,
    title: "Advanced CSS",
    description:
      "Take your CSS skills to the next level with modern techniques.",
    category: "Web",
    icon: "🎨",
    lessons: [
      { title: "Flexbox Layout", duration: "30 min" },
      { title: "CSS Grid System", duration: "35 min" },
      { title: "Animations & Transitions", duration: "40 min" },
      { title: "CSS Variables", duration: "25 min" },
      { title: "Modern CSS Features", duration: "30 min" },
    ],
    notes: `<h3>Course Overview</h3>
            <p>Master advanced CSS techniques including Flexbox, Grid, animations, and modern CSS features.</p>
            <h4>What You'll Learn:</h4>
            <ul>
                <li>Advanced layout with Flexbox and Grid</li>
                <li>Creating smooth animations</li>
                <li>CSS custom properties</li>
                <li>Modern CSS best practices</li>
            </ul>`,
  },
];

let enrolled = [];
let courseProgress = {};
let completedLessons = {};
let filteredCourses = courses;
let currentTab = "explore";
let currentEnrollmentKey = {};

// ----------------- LOGIN FUNCTION -----------------
function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainApp").style.display = "block";
    loadCourses();
    fetchEnrollments();
  } else {
    alert("Incorrect username or password!\nUse: student / 1234");
  }
}

// ----------------- LOAD COURSES -----------------
function loadCourses() {
  const courseList = document.getElementById("courseList");
  courseList.innerHTML = "";

  if (filteredCourses.length === 0) {
    courseList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🔍</div>
        <h3 style="color: #94a3b8;">No courses found</h3>
        <p>Try adjusting your search or filters</p>
      </div>
    `;
    return;
  }

  filteredCourses.forEach((course) => {
    const card = document.createElement("div");
    card.className = "course-card";
    card.onclick = () => viewCourse(course.id);

    const isEnrolled = enrolled.some((c) => c.id === course.id);

    card.innerHTML = `
      <div class="course-header">${course.icon}</div>
      <div class="course-body">
        <h3 class="course-title">${course.title}</h3>
        <p class="course-description">${course.description}</p>
        <div class="course-meta">
          <span class="category-badge">${course.category}</span>
          <span style="font-size: 12px; color: #64748b;">${
            course.lessons.length
          } lessons</span>
        </div>
        ${
          isEnrolled
            ? '<span style="color: #0ea5e9; font-size: 12px; font-weight: 500;">✓ Enrolled</span>'
            : ""
        }
      </div>
    `;
    courseList.appendChild(card);
  });
}

// ----------------- VIEW COURSE DETAILS -----------------
function viewCourse(id) {
  const course = courses.find((c) => c.id === id);
  const modal = document.getElementById("courseModal");
  const isEnrolled = enrolled.some((c) => c.id === course.id);
  const progress = courseProgress[course.id] || 0;
  const courseLessons = completedLessons[course.id] || [];

  document.getElementById("modalTitle").textContent = course.title;
  document.getElementById(
    "modalCategory"
  ).textContent = `${course.icon} ${course.category}`;

  let lessonsHTML = '<ul class="lesson-list">';
  course.lessons.forEach((lesson, index) => {
    const isCompleted = courseLessons.includes(index);
    lessonsHTML += `
      <li class="lesson-item ${isCompleted ? "completed" : ""}">
        <div class="lesson-icon ${isCompleted ? "completed" : ""}">${
      isCompleted ? "✓" : index + 1
    }</div>
        <div style="flex: 1;">
          <strong style="color: ${isCompleted ? "#10b981" : "#e2e8f0"};">${
      lesson.title
    }</strong>
          <div style="font-size: 12px; color: #64748b;">${lesson.duration}</div>
        </div>
        ${
          isEnrolled
            ? `
          <button class="lesson-complete-btn ${isCompleted ? "completed" : ""}" 
                  onclick="event.stopPropagation(); completeLesson(${
                    course.id
                  }, ${index})"
                  ${isCompleted ? "disabled" : ""}>
            ${isCompleted ? "✓ Completed" : "Mark Complete"}
          </button>
        `
            : ""
        }
      </li>
    `;
  });
  lessonsHTML += "</ul>";

  document.getElementById("modalBody").innerHTML = `
    ${course.notes}
    <h3 style="margin-top: 30px;">Course Content</h3>
    ${lessonsHTML}
    ${
      isEnrolled
        ? `
      <div style="margin-top: 30px; padding: 20px; background: rgba(14, 165, 233, 0.1); border-radius: 8px; border: 1px solid #0ea5e9;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
          <span style="font-weight: 600; color: #0ea5e9;">Course Progress</span>
          <span style="font-weight: bold; color: #0ea5e9;">${progress}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
        <div style="margin-top: 15px; color: #94a3b8; font-size: 14px;">
          ${courseLessons.length} of ${course.lessons.length} lessons completed
        </div>
      </div>
    `
        : `
      <button class="btn" onclick="enroll(${course.id})" style="margin-top: 20px;">Enroll in This Course</button>
    `
    }
    <button class="btn btn-secondary" onclick="closeModal()" style="margin-top: 10px;">Close</button>
  `;

  modal.style.display = "block";
}

function closeDetails() {
  document.getElementById("courseDetails").style.display = "none";
}

// ----------------- COMPLETE LESSON -----------------
function completeLesson(courseId, lessonIndex) {
  if (!completedLessons[courseId]) {
    completedLessons[courseId] = [];
  }

  if (!completedLessons[courseId].includes(lessonIndex)) {
    completedLessons[courseId].push(lessonIndex);

    const course = courses.find((c) => c.id === courseId);
    const totalLessons = course.lessons.length;
    const completedCount = completedLessons[courseId].length;
    const newProgress = Math.round((completedCount / totalLessons) * 100);

    courseProgress[courseId] = newProgress;

    // Update Firebase
    if (currentEnrollmentKey[courseId]) {
      const enrollmentRef = ref(
        db,
        `enrollments/${currentEnrollmentKey[courseId]}`
      );
      update(enrollmentRef, {
        progress: newProgress,
        completedLessons: completedLessons[courseId],
      });
    }

    if (newProgress === 100) {
      setTimeout(() => {
        alert(
          "🎉 Congratulations! You've completed this course!\n\nYour certificate is now available in the Certificates tab!"
        );
      }, 300);
    }

    viewCourse(courseId);
    updateEnrolledView();
    updateCertificatesView();
  }
}

// ----------------- ENROLL COURSE -----------------
function enroll(id) {
  const course = courses.find((c) => c.id === id);
  if (!enrolled.find((c) => c.id === course.id)) {
    enrolled.push(course);
    courseProgress[course.id] = 0;
    completedLessons[course.id] = [];

    // SAVE TO FIREBASE
    const newEnrollRef = push(enrollRef, {
      username: DEMO_USERNAME,
      courseId: course.id,
      courseTitle: course.title,
      progress: 0,
      completedLessons: [],
    });

    currentEnrollmentKey[course.id] = newEnrollRef.key;

    alert("🎉 Successfully enrolled in: " + course.title);
    closeModal();
    loadCourses();
    updateEnrolledView();
  } else {
    alert("Already enrolled!");
  }
}

// ----------------- UPDATE ENROLLED VIEW -----------------
function updateEnrolledView() {
  const container = document.getElementById("enrolledCourses");

  if (enrolled.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📚</div>
        <h3 style="color: #94a3b8;">No enrolled courses yet</h3>
        <p>Start learning by enrolling in courses from the Explore tab</p>
      </div>
    `;
    return;
  }

  container.innerHTML = enrolled
    .map((course) => {
      const progress = courseProgress[course.id] || 0;
      const courseLessons = completedLessons[course.id] || [];
      return `
      <div class="enrolled-card">
        <div class="enrolled-header">
          <div>
            <h3>${course.icon} ${course.title}</h3>
            <p style="color: #64748b; font-size: 14px; margin-top: 5px;">${
              course.category
            }</p>
          </div>
          ${
            progress === 100
              ? '<span class="certificate-badge">🏆 Completed</span>'
              : ""
          }
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px; color: #94a3b8;">
          <span>${courseLessons.length} of ${
        course.lessons.length
      } lessons completed</span>
          <span style="font-weight: bold; color: #0ea5e9;">${progress}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
        <button class="btn ${
          progress === 100 ? "btn-success" : ""
        }" onclick="viewCourse(${course.id})" style="margin-top: 15px;">
          ${
            progress === 100
              ? "✓ Review Course"
              : progress > 0
              ? "Continue Learning"
              : "Start Learning"
          }
        </button>
      </div>
    `;
    })
    .join("");
}

// ----------------- UPDATE CERTIFICATES VIEW -----------------
function updateCertificatesView() {
  const container = document.getElementById("certificatesList");
  const completed = enrolled.filter((c) => (courseProgress[c.id] || 0) === 100);

  if (completed.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🏆</div>
        <h3 style="color: #94a3b8;">No certificates yet</h3>
        <p>Complete courses to earn certificates</p>
      </div>
    `;
    return;
  }

  container.innerHTML = completed
    .map(
      (course) => `
    <div class="enrolled-card" style="border: 2px solid #fbbf24; background: linear-gradient(135deg, rgba(251, 191, 36, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%);">
      <div style="text-align: center; padding: 30px;">
        <div style="font-size: 80px; margin-bottom: 20px;">🏆</div>
        <h2 style="margin-bottom: 15px; color: #fbbf24; font-size: 28px;">Certificate of Completion</h2>
        <p style="color: #94a3b8; margin-bottom: 25px; font-size: 16px;">This certifies that <strong style="color: #0ea5e9;">Student</strong> has successfully completed</p>
        <h3 style="color: #e2e8f0; margin-bottom: 20px; font-size: 24px;">${course.title}</h3>
        <p style="color: #64748b; margin-bottom: 30px;">${course.icon} ${course.category}</p>
        <button class="btn" style="background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);">Download Certificate</button>
      </div>
    </div>
  `
    )
    .join("");
}

// ----------------- FETCH ENROLLMENTS FROM FIREBASE -----------------
function fetchEnrollments() {
  onValue(enrollRef, (snapshot) => {
    const data = snapshot.val();
    enrolled = [];
    courseProgress = {};
    completedLessons = {};
    currentEnrollmentKey = {};

    if (data) {
      Object.entries(data).forEach(([key, item]) => {
        if (item.username === DEMO_USERNAME) {
          const course = courses.find((c) => c.id === item.courseId);
          if (course && !enrolled.find((c) => c.id === course.id)) {
            enrolled.push(course);
            courseProgress[course.id] = item.progress || 0;
            completedLessons[course.id] = item.completedLessons || [];
            currentEnrollmentKey[course.id] = key;
          }
        }
      });
    }
    updateEnrolledView();
    updateCertificatesView();
  });
}

// ----------------- SEARCH & FILTER -----------------
function searchCourses() {
  const query = document.getElementById("searchBar").value.toLowerCase();
  filteredCourses = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(query) ||
      c.description.toLowerCase().includes(query)
  );
  loadCourses();
}

function filterCategory(category) {
  // Update chip active state
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.remove("active");
    if (
      chip.textContent.includes(category) ||
      (category === "All" && chip.textContent.includes("All"))
    ) {
      chip.classList.add("active");
    }
  });

  if (category === "All") {
    filteredCourses = courses;
  } else {
    filteredCourses = courses.filter((c) => c.category === category);
  }
  loadCourses();
}

// ----------------- TAB SWITCHING -----------------
function switchTab(tab) {
  currentTab = tab;

  // Update tab buttons
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  // Hide all tabs
  document.querySelectorAll(".tab-content").forEach((content) => {
    content.classList.remove("active");
  });

  // Show selected tab
  if (tab === "explore") {
    document.getElementById("exploreTab").classList.add("active");
  } else if (tab === "enrolled") {
    document.getElementById("enrolledTab").classList.add("active");
    updateEnrolledView();
  } else if (tab === "certificates") {
    document.getElementById("certificatesTab").classList.add("active");
    updateCertificatesView();
  }
}

// ----------------- MODAL FUNCTIONS -----------------
function closeModal() {
  document.getElementById("courseModal").style.display = "none";
}

function closeModalOnBackdrop(event) {
  if (event.target.id === "courseModal") {
    closeModal();
  }
}

// Close modal with Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
  }
});

// ----------------- MAKE FUNCTIONS GLOBAL FOR HTML -----------------
window.login = login;
window.viewCourse = viewCourse;
window.closeDetails = closeDetails;
window.enroll = enroll;
window.searchCourses = searchCourses;
window.filterCategory = filterCategory;
window.switchTab = switchTab;
window.completeLesson = completeLesson;
window.closeModal = closeModal;
window.closeModalOnBackdrop = closeModalOnBackdrop;
