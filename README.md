🎓 Student Attendance System
A fully functional Student Attendance System built from scratch using pure HTML, CSS, and JavaScript — no frameworks, no libraries, just the fundamentals done right.
📸 Preview
A clean, professional attendance tracker that lets you manage students, mark daily attendance, and view a full summary — all in the browser.
✨ Features
➕ Add & Remove Students — dynamically manage your student list
✅ Mark Attendance — mark each student as Present or Absent
💾 Save Daily Attendance — saves each day's record permanently
📊 Attendance Summary Table — shows total present days, absent days, attendance %, and status
🟢 Smart Status Badge — automatically shows Good (≥75%) or ⚠ Below 75%
📅 Live Date Display — shows today's date, month, year, and day name automatically
🗃️ localStorage — data persists even after closing or refreshing the browser


🛠️ Built With
TechnologyPurposeHTMLStructure and layout of the appCSSStyling, Flexbox, Grid, hover effectsJavaScriptLogic, DOM manipulation, data handlinglocalStorageSaving student data in the browsernew Date()Live date and time display

📚 Concepts Used

DOM Manipulation — querySelector, innerHTML, onclick
Array of Objects — each student stored as { name, presentDays, absentDays }
localStorage — getItem, setItem, JSON.parse, JSON.stringify
For Loops — used to render student lists and summary table
Functions — modular functions for each feature
CSS Flexbox & Grid — responsive layout
💡 How It Works

Add a student — type a name and click Add Student. The student is saved to localStorage instantly.
Mark attendance — click ✓ Present or ✕ Absent for each student. Your selection is highlighted but not saved yet.
Save attendance — click Save Today Attendance. This locks in today's record and updates each student's present/absent count.
View summary — the summary table updates automatically showing attendance percentage and status for every student.


🧠 What I Learned

How to store and retrieve structured data using localStorage
How to work with arrays of objects and loop through them to build dynamic UI
How DOM manipulation can make a page feel like a real application
How to break a project into small functions that each do one job
How to calculate percentages and display conditional styling based on logic
