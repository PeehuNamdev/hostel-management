/* ==========================================================================
   HostelEase - Student Dashboard Logic
   Handles student profile, complaints, announcements, and mess feedback.
   ========================================================================== */

let activeStatusFilter = "All";

document.addEventListener("DOMContentLoaded", function () {
  const currentUser = getCurrentUser();

  // Protect student dashboard route
  if (!currentUser || currentUser.role !== "student") {
    window.location.href = "login.html";
    return;
  }

  // Display student details
  document.getElementById("studentNameDisplay").textContent = currentUser.name;
  document.getElementById("studentInfoDisplay").textContent =
    "Room " + currentUser.roomNumber + " | " + currentUser.hostelBlock + " | " + currentUser.email;

  // Initial rendering
  refreshStudentDashboard(currentUser);

  // Set up interactive forms and filters
  setupComplaintForm(currentUser);
  setupComplaintFilters(currentUser);
  setupStarRating();
  setupFeedbackForm(currentUser);
});

/**
 * Refresh stats, complaints table, announcements, and feedback list.
 */
function refreshStudentDashboard(student) {
  const allComplaints = getStorageData(STORAGE_KEYS.COMPLAINTS, []);
  const myComplaints = allComplaints.filter(function (complaint) {
    return complaint.studentEmail === student.email;
  });

  // Update summary counters
  const totalCount = myComplaints.length;
  const pendingCount = myComplaints.filter(function (c) {
    return c.status === "Pending";
  }).length;
  const resolvedCount = myComplaints.filter(function (c) {
    return c.status === "Resolved";
  }).length;

  document.getElementById("totalComplaintsCount").textContent = totalCount;
  document.getElementById("pendingComplaintsCount").textContent = pendingCount;
  document.getElementById("resolvedComplaintsCount").textContent = resolvedCount;

  // Render complaints table
  renderStudentComplaintsTable(myComplaints);

  // Render recent announcements
  const announcements = getStorageData(STORAGE_KEYS.ANNOUNCEMENTS, []);
  renderAnnouncementsList("studentAnnouncementsList", announcements);

  // Render student's recent food feedback
  renderStudentFeedbackList(student);
}

/**
 * Render the student's submitted complaints filtered by active status.
 */
function renderStudentComplaintsTable(myComplaints) {
  const tbody = document.getElementById("studentComplaintsBody");
  const filtered = myComplaints.filter(function (complaint) {
    return activeStatusFilter === "All" || complaint.status === activeStatusFilter;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">No complaints found for this view.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered
    .map(function (c) {
      const badgeClass = c.status === "Resolved" ? "badge-resolved" : "badge-pending";
      return `
        <tr>
          <td><strong>${escapeHTML(c.id)}</strong></td>
          <td>
            <strong>${escapeHTML(c.title)}</strong><br />
            <small style="color: var(--text-muted);">${escapeHTML(c.description)}</small>
          </td>
          <td><span class="badge badge-category">${escapeHTML(c.category)}</span></td>
          <td>${escapeHTML(c.date)}</td>
          <td><span class="badge ${badgeClass}">${escapeHTML(c.status)}</span></td>
        </tr>
      `;
    })
    .join("");
}

/**
 * Handle new complaint submission and save to LocalStorage.
 */
function setupComplaintForm(student) {
  const form = document.getElementById("complaintForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = document.getElementById("complaintTitle").value.trim();
    const category = document.getElementById("complaintCategory").value;
    const description = document.getElementById("complaintDescription").value.trim();

    if (!title || !category || !description) {
      showAlert("complaintAlert", "Please fill in title, category, and description.", "error");
      return;
    }

    const newComplaint = {
      id: generateComplaintId(),
      studentName: student.name,
      studentEmail: student.email,
      roomNumber: student.roomNumber,
      hostelBlock: student.hostelBlock,
      title: title,
      category: category,
      description: description,
      status: "Pending",
      date: getTodayDate()
    };

    const complaints = getStorageData(STORAGE_KEYS.COMPLAINTS, []);
    complaints.unshift(newComplaint); // Show newest first
    saveStorageData(STORAGE_KEYS.COMPLAINTS, complaints);

    form.reset();
    showAlert(
      "complaintAlert",
      "Complaint submitted successfully! Tracking ID: " + newComplaint.id,
      "success"
    );
    refreshStudentDashboard(student);
  });
}

/**
 * Filter buttons (All / Pending / Resolved) for student complaints table.
 */
function setupComplaintFilters(student) {
  const buttons = document.querySelectorAll("#complaintFilterGroup .filter-btn");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      activeStatusFilter = btn.getAttribute("data-filter");
      refreshStudentDashboard(student);
    });
  });
}

/**
 * Interactive 1-5 star rating control for food feedback.
 */
function setupStarRating() {
  const starButtons = document.querySelectorAll("#starRatingContainer .star-btn");
  const ratingInput = document.getElementById("feedbackRating");
  const ratingLabel = document.getElementById("ratingLabel");

  starButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedRating = parseInt(button.getAttribute("data-value"), 10);
      ratingInput.value = selectedRating;
      ratingLabel.textContent = "Selected Rating: " + selectedRating + " / 5 stars";

      starButtons.forEach(function (star) {
        const starVal = parseInt(star.getAttribute("data-value"), 10);
        star.classList.toggle("active", starVal <= selectedRating);
      });
    });
  });
}

/**
 * Handle food feedback submission and save to LocalStorage.
 */
function setupFeedbackForm(student) {
  const form = document.getElementById("feedbackForm");
  const starButtons = document.querySelectorAll("#starRatingContainer .star-btn");
  const ratingInput = document.getElementById("feedbackRating");
  const ratingLabel = document.getElementById("ratingLabel");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const rating = parseInt(ratingInput.value, 10);
    const suggestions = document.getElementById("feedbackSuggestions").value.trim();

    if (!rating || rating < 1 || rating > 5) {
      showAlert("feedbackAlert", "Please select a star rating between 1 and 5.", "error");
      return;
    }

    if (!suggestions) {
      showAlert("feedbackAlert", "Please write your suggestions before submitting.", "error");
      return;
    }

    const feedbackEntry = {
      studentName: student.name,
      roomNumber: student.roomNumber,
      hostelBlock: student.hostelBlock,
      rating: rating,
      suggestions: suggestions,
      date: getTodayDate()
    };

    const feedbackList = getStorageData(STORAGE_KEYS.FEEDBACK, []);
    feedbackList.unshift(feedbackEntry);
    saveStorageData(STORAGE_KEYS.FEEDBACK, feedbackList);

    // Reset form and stars
    form.reset();
    ratingInput.value = "0";
    ratingLabel.textContent = "Select a rating from 1 to 5 stars";
    starButtons.forEach(function (star) {
      star.classList.remove("active");
    });

    showAlert("feedbackAlert", "Thank you! Your mess feedback has been saved.", "success");
    renderStudentFeedbackList(student);
  });
}

/**
 * Display food feedback submitted by the logged-in student.
 */
function renderStudentFeedbackList(student) {
  const container = document.getElementById("studentFeedbackList");
  const allFeedback = getStorageData(STORAGE_KEYS.FEEDBACK, []);
  const myFeedback = allFeedback.filter(function (item) {
    return item.studentName === student.name && item.roomNumber === student.roomNumber;
  });

  if (myFeedback.length === 0) {
    container.innerHTML = `<p class="empty-state">You have not submitted any food feedback yet.</p>`;
    return;
  }

  container.innerHTML = myFeedback
    .slice(0, 4)
    .map(function (item) {
      return `
        <div style="padding: 0.75rem 0; border-bottom: 1px solid var(--border-grey);">
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
            <div>${renderStarsHTML(item.rating)}</div>
            <small style="color: var(--text-muted);">${escapeHTML(item.date)}</small>
          </div>
          <p style="font-size: 0.9rem;">${escapeHTML(item.suggestions)}</p>
        </div>
      `;
    })
    .join("");
}
