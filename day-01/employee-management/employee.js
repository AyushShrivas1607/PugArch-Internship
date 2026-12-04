
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let employees = [];
let nextId = 1;

// Add Employee
function addEmployee() {
    rl.question("Enter employee name: ", (name) => {
        rl.question("Enter department: ", (department) => {
            rl.question("Enter salary: ", (salary) => {

                salary = Number(salary);

                if (!name.trim() || !department.trim() ||
                    !Number.isFinite(salary) || salary <= 0) {
                    console.log("Invalid employee details!");
                    return mainMenu();
                }

                employees.push({
                    id: nextId++,
                    name,
                    department,
                    salary
                });

                console.log("Employee added successfully!");
                mainMenu();
            });
        });
    });
}

// Update Employee
function updateEmployee() {
    rl.question("Enter employee ID to update: ", (id) => {
        const employee = employees.find(emp => emp.id === Number(id));

        if (!employee) {
            console.log("Employee not found!");
            return mainMenu();
        }

        rl.question("Enter new name: ", (name) => {
            rl.question("Enter new department: ", (department) => {
                rl.question("Enter new salary: ", (salary) => {

                    salary = Number(salary);

                    if (!name.trim() || !department.trim() ||
                        !Number.isFinite(salary) || salary <= 0) {
                        console.log("Invalid details!");
                        return mainMenu();
                    }

                    employee.name = name;
                    employee.department = department;
                    employee.salary = salary;

                    console.log("Employee updated successfully!");
                    mainMenu();
                });
            });
        });
    });
}

// Delete Employee
function deleteEmployee() {
    rl.question("Enter employee ID to delete: ", (id) => {
        const index = employees.findIndex(
            emp => emp.id === Number(id)
        );

        if (index === -1) {
            console.log("Employee not found!");
        } else {
            employees.splice(index, 1);
            console.log("Employee deleted successfully!");
        }

        mainMenu();
    });
}

// Search Employee
function searchEmployee() {
    rl.question("Enter employee ID or name: ", (search) => {
        const employee = employees.find(emp =>
            emp.id === Number(search) ||
            emp.name.toLowerCase().includes(search.toLowerCase())
        );

        if (employee) {
            console.log("\nEmployee Found:");
            console.log(employee);
        } else {
            console.log("Employee not found!");
        }

        mainMenu();
    });
}

// List Employees
function listEmployees() {
    if (employees.length === 0) {
        console.log("No employees available.");
    } else {
        console.log("\n----- Employee List -----");

        employees.forEach(emp => {
            console.log(
                `ID: ${emp.id} | Name: ${emp.name} | Department: ${emp.department} | Salary: ${emp.salary}`
            );
        });
    }

    mainMenu();
}

// Highest Salary
function highestSalary() {
    if (employees.length === 0) {
        console.log("No employees available.");
    } else {
        const highest = employees.reduce((max, emp) =>
            emp.salary > max.salary ? emp : max
        );

        console.log("\nHighest Paid Employee:");
        console.log(highest);
    }

    mainMenu();
}

// Average Salary
function averageSalary() {
    if (employees.length === 0) {
        console.log("No employees available.");
    } else {
        const total = employees.reduce(
            (sum, emp) => sum + emp.salary, 0
        );

        const average = total / employees.length;

        console.log("Average Salary: " + average.toFixed(2));
    }

    mainMenu();
}

// Department Filter
function departmentFilter() {
    rl.question("Enter department name: ", (department) => {

        const filtered = employees.filter(emp =>
            emp.department.toLowerCase() === department.toLowerCase()
        );

        if (filtered.length === 0) {
            console.log("No employees found in this department.");
        } else {
            console.log("\nDepartment Employees:");

            filtered.forEach(emp => {
                console.log(emp);
            });
        }

        mainMenu();
    });
}

// Main Menu
function mainMenu() {
    console.log("\n========== EMPLOYEE MANAGEMENT SYSTEM ==========");
    console.log("1. Add Employee");
    console.log("2. Update Employee");
    console.log("3. Delete Employee");
    console.log("4. Search Employee");
    console.log("5. List Employees");
    console.log("6. Highest Salary");
    console.log("7. Average Salary");
    console.log("8. Department Filter");
    console.log("9. Exit");

    rl.question("\nEnter your choice: ", (choice) => {

        switch (choice) {
            case "1":
                addEmployee();
                break;

            case "2":
                updateEmployee();
                break;

            case "3":
                deleteEmployee();
                break;

            case "4":
                searchEmployee();
                break;

            case "5":
                listEmployees();
                break;

            case "6":
                highestSalary();
                break;

            case "7":
                averageSalary();
                break;

            case "8":
                departmentFilter();
                break;

            case "9":
                console.log("Thank you for using Employee Management System!");
                rl.close();
                break;

            default:
                console.log("Invalid choice! Try again.");
                mainMenu();
        }
    });
}

// Start Application
mainMenu();
