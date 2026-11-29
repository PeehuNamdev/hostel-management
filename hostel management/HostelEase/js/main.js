/* ==========================================================================
   HostelEase - Shared Utilities & Sample Data Initialization
   ========================================================================== */

// LocalStorage Keys used across the entire project
const STORAGE_KEYS = {
  USERS: "hostelEase_users",
  CURRENT_USER: "hostelEase_currentUser",
  COMPLAINTS: "hostelEase_complaints",
  FEEDBACK: "hostelEase_feedback",
  ANNOUNCEMENTS: "hostelEase_announcements",
  COMPLAINT_COUNTER: "hostelEase_complaintCounter"
};

/**
 * Read JSON data safely from LocalStorage.
 */
function getStorageData(key, fallbackValue) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallbackValue;
  } catch (error) {
    return fallbackValue;
  }
}

/**
 * Save JSON data into LocalStorage.
 */
function saveStorageData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

/**
 * Seed sample data into LocalStorage on first visit so the project
 * looks populated during the initial demonstration.
 */
function initializeSampleData() {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const sampleUsers = [
      {
        name: "Aarav Sharma",
        email: "aarav@college.edu",
        password: "student123",
        roomNumber: "204",
        hostelBlock: "Block A",
        role: "student"
      },
      {
        name: "Priya Verma",
        email: "priya@college.edu",
        password: "student123",
        roomNumber: "112",
        hostelBlock: "Block B",
        role: "student"
      }
    ];
    saveStorageData(STORAGE_KEYS.USERS, sampleUsers);
  }

  if (!localStorage.getItem(STORAGE_KEYS.COMPLAINTS)) {
    const sampleComplaints = [
      {
        id: "HE-1001",
        studentName: "Aarav Sharma",
        studentEmail: "aarav@college.edu",
        roomNumber: "204",
        hostelBlock: "Block A",
        title: "Ceiling fan making loud noise",
        category: "Electricity",
        description: "The ceiling fan in Room 204 rotates slowly and makes a rattling sound at night.",
        status: "Pending",
        date: "2026-11-26"
      },
      {
        id: "HE-1002",
        studentName: "Aarav Sharma",
        studentEmail: "aarav@college.edu",
        roomNumber: "204",
        hostelBlock: "Block A",
        title: "Slow Wi-Fi speed on 2nd floor",
        category: "Wi-Fi",
        description: "Wi-Fi disconnects frequently near the east wing study tables.",
        status: "Resolved",
        date: "2026-11-22"
      },
      {
        id: "HE-1003",
        studentName: "Priya Verma",
        studentEmail: "priya@college.edu",
        roomNumber: "112",
        hostelBlock: "Block B",
        title: "Low water pressure in washroom",
        category: "Water supply",
        description: "Morning water flow on the 1st floor of Block B has been very low since yesterday.",
        status: "Pending",
        date: "2026-11-27"
      }
    ];
    saveStorageData(STORAGE_KEYS.COMPLAINTS, sampleComplaints);
    localStorage.setItem(STORAGE_KEYS.COMPLAINT_COUNTER, "1003");
  }

  if (!localStorage.getItem(STORAGE_KEYS.FEEDBACK)) {
    const sampleFeedback = [
      {
        studentName: "Aarav Sharma",
        roomNumber: "204",
        hostelBlock: "Block A",
        rating: 4,
        suggestions: "Breakfast poha and lunch dal were really good today. Please keep dinner slightly less oily.",
        date: "2026-11-27"
      },
      {
        studentName: "Priya Verma",
        roomNumber: "112",
        hostelBlock: "Block B",
        rating: 5,
        suggestions: "Evening snacks and masala tea were fresh and served on time!",
        date: "2026-11-26"
      }
    ];
    saveStorageData(STORAGE_KEYS.FEEDBACK, sampleFeedback);
  }

  if (!localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS)) {
    const sampleAnnouncements = [
      {
        id: "ANN-1",
        title: "Annual Hostel Wi-Fi Upgrade",
        message: "Router maintenance in Block A and Block B is scheduled for Sunday from 2:00 PM to 4:00 PM.",
        date: "2026-11-28"
      },
      {
        id: "ANN-2",
        title: "Winter Mess Timing Update",
        message: "Dinner will be served from 7:45 PM to 9:45 PM starting this Monday. Please carry your mess card.",
        date: "2026-11-25"
      }
    ];
    saveStorageData(STORAGE_KEYS.ANNOUNCEMENTS, sampleAnnouncements);
  }
}

/**
 * Generate a unique sequential complaint ID (e.g., HE-1004).
 */
function generateComplaintId() {
  const currentCounter = parseInt(localStorage.getItem(STORAGE_KEYS.COMPLAINT_COUNTER) || "1000", 10);
  const nextCounter = currentCounter + 1;
  localStorage.setItem(STORAGE_KEYS.COMPLAINT_COUNTER, String(nextCounter));
  return "HE-" + nextCounter;
}

/**
 * Get the currently logged-in user (student or admin).
 */
function getCurrentUser() {
  return getStorageData(STORAGE_KEYS.CURRENT_USER, null);
}

/**
 * Clear session and return to login page.
 */
function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  window.location.href = "login.html";
}

/**
 * Return today's date in YYYY-MM-DD format.
 */
function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

/**
 * Escape HTML special characters before rendering user-supplied strings.
 */
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Display an inline alert message inside a target element.
 */
function showAlert(elementId, message, type) {
  const alertBox = document.getElementById(elementId);
  if (!alertBox) return;

  alertBox.textContent = message;
  alertBox.className = "alert show " + (type === "success" ? "alert-success" : "alert-error");
}

/**
 * Render Unicode stars for a rating (1 to 5).
 */
function renderStarsHTML(rating) {
  const filled = "\u2605".repeat(rating);
  const empty = "\u2606".repeat(5 - rating);
  return `<span class="stars-display" aria-label="${rating} out of 5 stars">${filled}${empty}</span> (${rating}/5)`;
}

/**
 * Render announcements list into any target container.
 */
function renderAnnouncementsList(containerId, announcements) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!announcements || announcements.length === 0) {
    container.innerHTML = `<div class="card empty-state">No announcements published yet.</div>`;
    return;
  }

  container.innerHTML = announcements
    .map(function (item) {
      return `
        <article class="announcement-item">
          <div class="announcement-meta">
            <h4>${escapeHTML(item.title)}</h4>
            <span>${escapeHTML(item.date)}</span>
          </div>
          <p>${escapeHTML(item.message)}</p>
        </article>
      `;
    })
    .join("");
}

/**
 * Set up mobile navbar toggle and update homepage auth links if logged in.
 */
function setupNavbar() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });
  }

  // Logout button on dashboards or homepage
  const logoutBtn = document.getElementById("logoutBtn") || document.getElementById("navLogoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", logoutUser);
  }

  // Update homepage login/register links when user already has an active session
  const navLoginLink = document.getElementById("navLoginLink");
  const navRegisterLink = document.getElementById("navRegisterLink");
  const navDashboardLink = document.getElementById("navDashboardLink");
  const navLogoutBtn = document.getElementById("navLogoutBtn");

  const user = getCurrentUser();
  if (user && navDashboardLink && navLogoutBtn) {
    if (navLoginLink) navLoginLink.style.display = "none";
    if (navRegisterLink) navRegisterLink.style.display = "none";
    navDashboardLink.style.display = "inline-block";
    navDashboardLink.href = user.role === "admin" ? "admin-dashboard.html" : "student-dashboard.html";
    navLogoutBtn.style.display = "inline-block";
  }
}

// Run shared setup once DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  initializeSampleData();
  setupNavbar();
});
