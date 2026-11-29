/* ==========================================================================
   HostelEase - Admin Dashboard Logic
   Manage all student complaints, feedback, and hostel announcements.
   ========================================================================== */

let adminStatusFilter = "All";
let selectedComplaintId = null;

document.addEventListener("DOMContentLoaded", function () {
  const currentUser = getCurrentUser();

  // Protect admin dashboard route
  if (!currentUser || currentUser.role !== "admin") {
    window.location.href = "login.html";
    return;
  }

  document.getElementById("adminNameDisplay").textContent = currentUser.name;

  refreshAdminDashboard();
  setupAdminFilters();
  setupAnnouncementForm();
  setupComplaintModal();
});

/**
 * Refresh all admin stats, complaints table, announcements, and feedback.
 */
function refreshAdminDashboard() {
  const complaints = getStorageData(STORAGE_KEYS.COMPLAINTS, []);
  const feedbackList = getStorageData(STORAGE_KEYS.FEEDBACK, []);
  const announcements = getStorageData(STORAGE_KEYS.ANNOUNCEMENTS, []);

  const total = complaints.length;
  const pending = complaints.filter(function (c) {
    return c.status === "Pending";
  }).length;
  const resolved = complaints.filter(function (c) {
    return c.status === "Resolved";
  }).length;

  document.getElementById("adminTotalComplaints").textContent = total;
  document.getElementById("adminPendingComplaints").textContent = pending;
  document.getElementById("adminResolvedComplaints").textContent = resolved;
  document.getElementById("adminTotalFeedback").textContent = feedbackList.length;

  renderAdminComplaintsTable(complaints);
  renderAnnouncementsList("adminAnnouncementsList", announcements);
  renderAdminFeedbackTable(feedbackList);
}

/**
 * Render all complaints in the admin table with View and Resolve actions.
 */
function renderAdminComplaintsTable(complaints) {
  const tbody = document.getElementById("adminComplaintsBody");
  const filtered = complaints.filter(function (c) {
    return adminStatusFilter === "All" || c.status === adminStatusFilter;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="empty-state">No complaints available in this category.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered
    .map(function (c) {
      const badgeClass = c.status === "Resolved" ? "badge-resolved" : "badge-pending";
      const resolveBtn =
        c.status === "Pending"
          ? `<button type="button" class="btn btn-success btn-sm" onclick="markComplaintResolved('${escapeHTML(c.id)}')">Mark Resolved</button>`
          : `<span style="color: var(--success-text); font-size: 0.85rem; font-weight: 600;">Completed</span>`;

      return `
        <tr>
          <td><strong>${escapeHTML(c.id)}</strong></td>
          <td>
            <strong>${escapeHTML(c.studentName)}</strong><br />
            <small style="color: var(--text-muted);">Room ${escapeHTML(c.roomNumber)} (${escapeHTML(c.hostelBlock)})</small>
          </td>
          <td>${escapeHTML(c.title)}</td>
          <td><span class="badge badge-category">${escapeHTML(c.category)}</span></td>
          <td>${escapeHTML(c.date)}</td>
          <td><span class="badge ${badgeClass}">${escapeHTML(c.status)}</span></td>
          <td>
            <div style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
              <button type="button" class="btn btn-secondary btn-sm" onclick="openComplaintDetails('${escapeHTML(c.id)}')">View</button>
              ${resolveBtn}
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

/**
 * Update a complaint status from Pending to Resolved in LocalStorage.
 */
function markComplaintResolved(complaintId) {
  const complaints = getStorageData(STORAGE_KEYS.COMPLAINTS, []);
  const target = complaints.find(function (c) {
    return c.id === complaintId;
  });

  if (target) {
    target.status = "Resolved";
    saveStorageData(STORAGE_KEYS.COMPLAINTS, complaints);
    refreshAdminDashboard();
  }
}

/**
 * Filter buttons for admin complaints table.
 */
function setupAdminFilters() {
  const buttons = document.querySelectorAll("#adminFilterGroup .filter-btn");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      adminStatusFilter = btn.getAttribute("data-filter");
      refreshAdminDashboard();
    });
  });
}

/**
 * Handle publishing a new hostel announcement.
 */
function setupAnnouncementForm() {
  const form = document.getElementById("announcementForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = document.getElementById("announcementTitle").value.trim();
    const message = document.getElementById("announcementMessage").value.trim();

    if (!title || !message) {
      showAlert("announcementAlert", "Please enter both an announcement title and message.", "error");
      return;
    }

    const announcements = getStorageData(STORAGE_KEYS.ANNOUNCEMENTS, []);
    const newAnnouncement = {
      id: "ANN-" + Date.now(),
      title: title,
      message: message,
      date: getTodayDate()
    };

    announcements.unshift(newAnnouncement);
    saveStorageData(STORAGE_KEYS.ANNOUNCEMENTS, announcements);

    form.reset();
    showAlert("announcementAlert", "Announcement published! Students can now see it on their dashboard.", "success");
    renderAnnouncementsList("adminAnnouncementsList", announcements);
  });
}

/**
 * Render student food feedback table.
 */
function renderAdminFeedbackTable(feedbackList) {
  const tbody = document.getElementById("adminFeedbackBody");

  if (!feedbackList || feedbackList.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">No student food feedback submitted yet.</td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = feedbackList
    .map(function (item) {
      return `
        <tr>
          <td><strong>${escapeHTML(item.studentName)}</strong></td>
          <td>Room ${escapeHTML(item.roomNumber)} (${escapeHTML(item.hostelBlock)})</td>
          <td>${renderStarsHTML(item.rating)}</td>
          <td>${escapeHTML(item.suggestions)}</td>
          <td>${escapeHTML(item.date)}</td>
        </tr>
      `;
    })
    .join("");
}

/**
 * Modal logic for inspecting full student complaint details.
 */
function setupComplaintModal() {
  const modal = document.getElementById("complaintModal");
  const closeBtn = document.getElementById("closeModalBtn");
  const closeFooterBtn = document.getElementById("modalCloseFooterBtn");
  const modalResolveBtn = document.getElementById("modalResolveBtn");

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    selectedComplaintId = null;
  }

  closeBtn.addEventListener("click", closeModal);
  closeFooterBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  modalResolveBtn.addEventListener("click", function () {
    if (selectedComplaintId) {
      markComplaintResolved(selectedComplaintId);
      closeModal();
    }
  });
}

/**
 * Open the complaint details modal for a given complaint ID.
 */
function openComplaintDetails(complaintId) {
  const complaints = getStorageData(STORAGE_KEYS.COMPLAINTS, []);
  const complaint = complaints.find(function (c) {
    return c.id === complaintId;
  });

  if (!complaint) return;

  selectedComplaintId = complaint.id;

  const modal = document.getElementById("complaintModal");
  const modalBody = document.getElementById("modalBodyContent");
  const modalResolveBtn = document.getElementById("modalResolveBtn");
  const badgeClass = complaint.status === "Resolved" ? "badge-resolved" : "badge-pending";

  modalBody.innerHTML = `
    <div class="detail-row"><strong>Complaint ID:</strong> ${escapeHTML(complaint.id)}</div>
    <div class="detail-row"><strong>Student Name:</strong> ${escapeHTML(complaint.studentName)}</div>
    <div class="detail-row"><strong>Student Email:</strong> ${escapeHTML(complaint.studentEmail)}</div>
    <div class="detail-row"><strong>Room &amp; Block:</strong> Room ${escapeHTML(complaint.roomNumber)}, ${escapeHTML(complaint.hostelBlock)}</div>
    <div class="detail-row"><strong>Category:</strong> ${escapeHTML(complaint.category)}</div>
    <div class="detail-row"><strong>Date Submitted:</strong> ${escapeHTML(complaint.date)}</div>
    <div class="detail-row"><strong>Status:</strong> <span class="badge ${badgeClass}">${escapeHTML(complaint.status)}</span></div>
    <div class="detail-row"><strong>Title:</strong> ${escapeHTML(complaint.title)}</div>
    <div class="detail-row">
      <strong>Description:</strong>
      <p style="margin-top: 0.35rem; background: var(--bg-light); padding: 0.75rem; border-radius: 8px;">
        ${escapeHTML(complaint.description)}
      </p>
    </div>
  `;

  modalResolveBtn.style.display = complaint.status === "Pending" ? "inline-block" : "none";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
