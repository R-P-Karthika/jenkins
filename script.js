/* LOGIN CHECK ONLY FOR DASHBOARD */
if (window.location.pathname.includes("dashboard.html")) {
if (localStorage.getItem("loggedIn") !== "true") {
window.location.href = "login.html";
}
}

/* LOGOUT FUNCTION */
function logout() {
localStorage.removeItem("loggedIn");
window.location.href = "login.html";
}

/* ===== YOUR ORIGINAL CODE BELOW ===== */

let students = [];
let rooms = [];
let fees = [];
let complaints = [];
let menu = [];

function showSection(id) {
document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
document.getElementById(id).classList.add('active');
}

function addStudent() {
let name = document.getElementById('studentName').value;
let course = document.getElementById('studentCourse').value;
students.push({name, course});
updateStudents();
}

function updateStudents() {
let list = document.getElementById('studentList');
list.innerHTML = '';
students.forEach(s => {
let li = document.createElement('li');
li.textContent = s.name + ' - ' + s.course;
list.appendChild(li);
});
document.getElementById('totalStudents').textContent = students.length;
}

function addRoom() {
let number = document.getElementById('roomNumber').value;
let type = document.getElementById('roomType').value;
rooms.push({number, type});
updateRooms();
}

function updateRooms() {
let list = document.getElementById('roomList');
list.innerHTML = '';
rooms.forEach(r => {
let li = document.createElement('li');
li.textContent = 'Room ' + r.number + ' (' + r.type + ')';
list.appendChild(li);
});
document.getElementById('totalRooms').textContent = rooms.length;
}

function addFee() {
let student = document.getElementById('feeStudent').value;
let amount = document.getElementById('feeAmount').value;
fees.push({student, amount});
updateFees();
}

function updateFees() {
let list = document.getElementById('feeList');
list.innerHTML = '';
fees.forEach(f => {
let li = document.createElement('li');
li.textContent = f.student + ' paid ₹' + f.amount;
list.appendChild(li);
});
}

function addComplaint() {
let text = document.getElementById('complaintText').value;
complaints.push(text);
updateComplaints();
}

function updateComplaints() {
let list = document.getElementById('complaintList');
list.innerHTML = '';
complaints.forEach(c => {
let li = document.createElement('li');
li.textContent = c;
list.appendChild(li);
});
}

function addMenu() {
let item = document.getElementById('menuItem').value;
menu.push(item);
updateMenu();
}

function updateMenu() {
let list = document.getElementById('menuList');
list.innerHTML = '';
menu.forEach(m => {
let li = document.createElement('li');
li.textContent = m;
list.appendChild(li);
});
}
