# HostelEase – Smart Hostel Life Management System

## 1. Project Introduction
**HostelEase** is a modern, beginner-friendly web application designed for college hostel students and wardens to simplify day-to-day hostel management. Instead of relying on paper registers or scattered messaging groups, students can submit maintenance complaints, check the daily mess menu, submit food feedback, read hostel announcements, and explore available hostel facilities in one organized platform.

This project is built specifically as a **B.Tech Computer Science college project** using clean, readable core web technologies along with a standalone C++ console program for basic logic demonstration.

---

## 2. Project Objectives
- Provide a single, easy-to-use portal for students to raise and track hostel complaints.
- Automatically generate unique complaint tracking IDs (`HE-1001`, `HE-1002`, etc.).
- Allow the hostel admin/warden to inspect complaints, mark them as **Resolved**, view student food feedback, and publish announcements.
- Display daily mess timings/menus and allow students to rate mess food (1–5 stars) with suggestions.
- Demonstrate client-side persistence using browser `LocalStorage` without external databases or frameworks.

---

## 3. Technologies Used
- **HTML5** – Semantic structure for all pages (`index.html`, `login.html`, `register.html`, `student-dashboard.html`, `admin-dashboard.html`).
- **CSS3** – Responsive layout using CSS Grid & Flexbox, navy/white/soft-purple/light-grey theme, smooth hover states.
- **Vanilla JavaScript** – Form validation, dynamic DOM updates, role-based demo login, unique complaint ID generation, filtering, and `LocalStorage` persistence.
- **Basic C++** – Standalone console program (`cpp/hostel_management.cpp`) demonstrating structures, arrays, functions, `if-else`, loops, and `switch` statements.

---

## 4. Features

### Homepage (`index.html`)
- Navigation bar with HostelEase branding and quick links.
- Hero section (*"Your Hostel Life, Made Easier."*) with Login and Register buttons.
- Overview of the 6 core hostel facilities (Wi-Fi, Laundry, Drinking water, Medical assistance, Study room, Sports facilities).
- Step-by-step explanation of the complaint system and categories.
- Footer with warden office contact details.

### Login & Registration (`login.html`, `register.html`)
- Student registration with Name, Email, Password, Room Number, and Hostel Block.
- Input validation and duplicate email checking.
- Demo login supporting both Student accounts and a Demo Admin account (`admin@hostelease.edu` / `admin123`), plus one-click auto-fill demo buttons.

### Student Dashboard (`student-dashboard.html`)
- Personalized greeting with student name, room number, and block.
- Live counters for **Total**, **Pending**, and **Resolved** complaints.
- Recent hostel announcements published by the admin.
- **Complaint Management:** Submit complaints across 6 categories (`Electricity`, `Water supply`, `Cleaning`, `Food quality`, `Wi-Fi`, `Other`), auto-generated IDs, and filterable status view (`All`, `Pending`, `Resolved`).
- **Mess Information:** Daily menu for Breakfast, Lunch, Snacks, and Dinner, plus a 1–5 star food feedback form.
- **Hostel Facilities:** Clean cards with icons and descriptions.

### Admin Dashboard (`admin-dashboard.html`)
- Summary statistics for total, pending, and resolved complaints, plus feedback count.
- Table of all student complaints with **View Details** modal and **Mark Resolved** button.
- View all student food feedback with star ratings.
- Publish new hostel announcements that immediately appear on the Student Dashboard.

### Standalone C++ Demo (`cpp/hostel_management.cpp`)
- Console menu to **Add a Complaint**, **Display All Complaints**, or **Exit**.

---

## 5. Folder Structure
```text
HostelEase/
│
├── index.html
├── login.html
├── register.html
├── student-dashboard.html
├── admin-dashboard.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   ├── auth.js
│   ├── student.js
│   └── admin.js
│
├── cpp/
│   └── hostel_management.cpp
│
├── assets/
│   └── images/
│       └── logo.svg
│
└── README.md
```

---

## 6. How to Run the Website
1. Download or open the `HostelEase` folder.
2. Double-click `index.html` to open it directly in any modern web browser (Chrome, Edge, Firefox).
3. Use the pre-loaded demo accounts on `login.html` or register a new student account:
   - **Demo Student:** `aarav@college.edu` / `student123`
   - **Demo Admin:** `admin@hostelease.edu` / `admin123`

*(All sample complaints, announcements, and feedback are automatically initialized on the first visit and stored in `LocalStorage`.)*

---

## 7. How to Compile and Run the C++ Program
Open a terminal inside the `HostelEase/cpp` folder and run:

### Using `g++` (Windows / Linux / macOS)
```bash
g++ hostel_management.cpp -o hostel_management
```

Then run the executable:
- **Windows:**
  ```powershell
  .\hostel_management.exe
  ```
- **Linux / macOS:**
  ```bash
  ./hostel_management
  ```

---

## 8. Limitations of the Project
- **Demo Authentication Only:** Login and registration use browser `LocalStorage` with plain demo data and are **not** secure for real-world production use.
- **Browser-Local Storage:** Data is stored only in the current browser on the same computer; clearing browser storage resets the data back to sample defaults.
- **No Backend Server:** There is no server-side database or real-time email/SMS notification system.
- **Standalone C++ Program:** The C++ console program is an independent academic demonstration and is not connected to the web interface.
