
let employees = [];
let editingId = null; 
function renderTable() {
    const tableBody = document.getElementById("employeeTable");
    tableBody.innerHTML = "";
    employees.forEach((emp) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.dept}</td>
            <td>${emp.gender}</td>
            <td>${emp.salary}</td>
            <td>${emp.address}</td>
            <td>
                <button class="edit-btn" onclick="editEmployee('${emp.id}')">Edit</button>
                <button class="delete-btn" onclick="deleteEmployee('${emp.id}')">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}
function openModal() {
    editingId = null;
    document.getElementById("modalTitle").textContent = "Add Employee";
    document.getElementById("employeeForm").reset();
    document.getElementById("empId").disabled = false;
    document.getElementById("employeeModal").style.display = "flex";
}
function closeModal() {
    document.getElementById("employeeModal").style.display = "none";
}

window.onclick = function (event) {
    const modal = document.getElementById("employeeModal");
    if (event.target === modal) {
        closeModal();
    }
};
// ----- Save (Add or Update) Employee -----
function saveEmployee() {
    const id = document.getElementById("empId").value.trim();
    const name = document.getElementById("empName").value.trim();
    const dept = document.getElementById("empDept").value.trim();
    const gender = document.getElementById("empGender").value;
    const salary = document.getElementById("empSalary").value.trim();
    const address = document.getElementById("empAddress").value.trim();
    if (!id || !name || !dept || !gender || !salary || !address) {
        alert("Please fill in all fields.");
        return;
    }
    if (editingId === null) {
        // Adding a new employee — check for duplicate ID
        const exists = employees.some((emp) => emp.id === id);
        if (exists) {
            alert("Employee ID already exists. Please use a unique ID.");
            return;
        }
        employees.push({ id, name, dept, gender, salary, address });
    } else {
        // Updating an existing employee
        const index = employees.findIndex((emp) => emp.id === editingId);
        if (index !== -1) {
            employees[index] = { id, name, dept, gender, salary, address };
        }
    }
    renderTable();
    closeModal();
}
// ----- Edit Employee -----
function editEmployee(id) {
    const emp = employees.find((emp) => emp.id === id);
    if (!emp) return;
    editingId = id;
    document.getElementById("modalTitle").textContent = "Edit Employee";
    document.getElementById("empId").value = emp.id;
    document.getElementById("empId").disabled = true; // prevent changing ID while editing
    document.getElementById("empName").value = emp.name;
    document.getElementById("empDept").value = emp.dept;
    document.getElementById("empGender").value = emp.gender;
    document.getElementById("empSalary").value = emp.salary;
    document.getElementById("empAddress").value = emp.address;
    document.getElementById("employeeModal").style.display = "flex";
}
// ----- Delete Employee -----
function deleteEmployee(id) {
    if (confirm("Are you sure you want to delete this employee?")) {
        employees = employees.filter((emp) => emp.id !== id);
        renderTable();
    }
}
// ----- Initial Render -----
renderTable();