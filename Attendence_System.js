// Date - Time - Year.
dateTime()
function dateTime(){
    const now = new Date();
    const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednessday', 'Thursday', 'Friday']
    const monthName = ['January','February','March','April','May','June',
                    'July','August','September','October','November','December'];
    document.querySelector('.date').textContent = now.getDate();
    document.querySelector('.month-year')
        .textContent = `${monthName[now.getMonth()]}, ${now.getFullYear()}`
    document.querySelector('.day-name').textContent = `(${dayName[now.getDay()]})`;
}

function onClickProp(event){
    if(event.key === 'Enter'){
        addStudentList();
    }
}
// Add Student
const studentList = JSON.parse(localStorage.getItem('students')) || [];
function addStudentList(){
    const inputElement = document.querySelector('.js-input-student-name');
    const inputValue = inputElement.value;
    if(inputElement.value.trim() === '') return;

    studentList.push({
        name: inputValue,
        presentDays: 0,
        absentDays: 0
    });
    let namingResult = '';

    for(let i = 0; i < studentList.length; i++){
        namingResult += `
        <div class="js-student-row">
            <div class="js-added-student">${studentList[i].name}</div>
            <button class="js-delete-button">🗑️</button>
        </div>
        `;
    }
    document.querySelector('.js-show-student')
        .innerHTML = namingResult
    localStorage.setItem('students', JSON.stringify(studentList));
    inputElement.value = ''
    showStudents();
    markAttendance();
    attendanceSummary();
}

// Show Added Students
showStudents();
function showStudents(){
    let result = '';
    for(let i = 0; i < studentList.length; i++){
        let data = `
        <div class="js-student-row">
            <div class="js-added-student">${studentList[i].name}</div>
            <button onclick="
                studentList.splice(${i}, 1)
                localStorage.setItem('students', JSON.stringify(studentList));
                showStudents()
                markAttendance()
                attendanceSummary()
            " class="js-delete-button">🗑️</button>
        </div>
        `
        result += data;
    }
    document.querySelector('.js-show-student')
        .innerHTML = result;
}

// Mark Attendence For Student As Present And Absent
markAttendance()
function markAttendance(){
    let attendanceHTML = '';

    for(let i = 0; i < studentList.length; i++){

        attendanceHTML += `
            <div class="attendance-row">
                <div>${studentList[i].name}</div>

                <button onclick="selectAttendance(${i}, 'present')" id="present-${i}" class="mark-attendance present">✓ Present</button>

                <button onclick="selectAttendance(${i}, 'absent')" id="absent-${i}" class="mark-attendance absent">✕ Absent</button>
                
            </div>
        `;
    }

    document.querySelector('.js-attendance-list')
        .innerHTML = attendanceHTML;
}

// Attendace Summary
attendanceSummary()
function attendanceSummary() {
    let summaryDetail = `
        <table style="width:100%; border-collapse: collapse;">
            <thead>
                <tr style="background-color: darkblue; color: white; ">
                    <th style="padding:10px;">#</th>
                    <th style="padding:10px;">Student Name</th>
                    <th style="padding:10px;">Total Present Days</th>
                    <th style="padding:10px;">Total Absent Days</th>
                    <th style="padding:10px;">Attendance %</th>
                    <th style="padding:10px;">Status</th>
                </tr>
            </thead>
            <tbody>
    `;

    for (let i = 0; i < studentList.length; i++) {
        const student = studentList[i];
        const totalDays = student.presentDays + student.absentDays;
        const percentage = totalDays === 0 ? 0 : ((student.presentDays / totalDays) * 100).toFixed(2);
        const isGood = percentage >= 75;

        summaryDetail += `
            <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding:10px; text-align:center;">${i + 1}</td>
                <td style="padding:10px;">${student.name}</td>
                <td style="padding:10px; text-align:center; color:green;">${student.presentDays}</td>
                <td style="padding:10px; text-align:center; color:red;">${student.absentDays}</td>
                <td style="padding:10px; text-align:center;">${percentage}%</td>
                <td style="padding:10px; text-align:center;">
                    <span style="
                        padding: 4px 10px;
                        border-radius: 6px;
                        border: 1px solid ${isGood ? 'green' : 'orange'};
                        color: ${isGood ? 'green' : 'orange'};
                        font-size: 13px;
                    ">
                        ${isGood ? 'Good' : 'Below 75%'}
                    </span>
                </td>
            </tr>
        `;
    }

    summaryDetail += `</tbody></table>`;
    document.querySelector('.js-all-attendance-summary').innerHTML = summaryDetail;

}

const todaySelection = {};
function selectAttendance(index, status){
    todaySelection[index] = status;
    const presentBtn = document.getElementById(`present-${index}`);
    const absentBtn = document.getElementById(`absent-${index}`);

    if(status === 'present'){
        presentBtn.style.outline = '3px solid green';
        absentBtn.style.outline = "none";
    }else{
        absentBtn.style.outline = '3px solid red';
        presentBtn.style.outline = 'none';
    }
}

function saveAttendance() {
    const keys = Object.keys(todaySelection);

    if (keys.length === 0) {
        alert('Please mark attendance for at least one student!');
        return;
    }
    for (let i = 0; i < keys.length; i++) {
        const index = keys[i];
        const status = todaySelection[index];
        if (status === 'present') {
            studentList[index].presentDays += 1;
        } else {
            studentList[index].absentDays += 1;
        }
    }
    localStorage.setItem('students', JSON.stringify(studentList));
    for (let i in todaySelection) {
        delete todaySelection[i];
    }
    markAttendance();
    attendanceSummary();
    alert('Attendance saved successfully!');
}
