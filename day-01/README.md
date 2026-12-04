# Employee Management System (CLI)

A simple, menu-driven **Employee Management System** built using JavaScript and Node.js. This application allows users to manage employee records directly through the command-line interface (CLI).

## Features

- **Add Employee:** Add a new employee with ID, name, department, and salary.
- **Update Employee:** Update existing employee details using their employee ID.
- **Delete Employee:** Remove an employee record using their ID.
- **Search Employee:** Search employees by ID or name.
- **List Employees:** Display all registered employees.
- **Highest Salary:** Find the employee receiving the highest salary.
- **Average Salary:** Calculate the average salary of all employees.
- **Department Filter:** Display employees belonging to a specific department.
- **Exit:** Safely close the application.

## Technologies Used

- JavaScript
- Node.js
- Readline Module (Built-in Node.js module)
- Arrays and Objects
- Array Methods (`push()`, `find()`, `findIndex()`, `filter()`, `reduce()`, `forEach()`, `splice()`)

## Project Structure

```text
Employee-Management-System/
│
├── employee.js
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Project Directory

```bash
cd Employee-Management-System
```

### 3. Run the Application

```bash
node employee.js
```

**Note:** Node.js must be installed on your system. No additional npm packages or dependencies are required.

## Application Menu

```text
========== EMPLOYEE MANAGEMENT SYSTEM ==========

1. Add Employee
2. Update Employee
3. Delete Employee
4. Search Employee
5. List Employees
6. Highest Salary
7. Average Salary
8. Department Filter
9. Exit

Enter your choice:
```

## Sample Employee Record

```javascript
{
    id: 1,
    name: "Rahul Sharma",
    department: "IT",
    salary: 45000
}
```

## Concepts Practiced

This project demonstrates practical implementation of:

- Functions and conditional statements
- Loops and switch-case
- Arrays and objects
- Callback functions
- Arrow functions
- Array manipulation methods
- Searching and filtering data
- Basic input validation
- Command-line application development

## Current Limitations

- Employee records are stored in memory using an array.
- Data is not permanently saved after closing the application.
- The application does not have a graphical user interface (GUI).

## Future Improvements

- Add file-based data storage using JSON.
- Implement employee data persistence.
- Add sorting by name and salary.
- Improve input validation.
- Develop a web-based user interface.

## Author

**Ayush Shrivas**

Computer Science Engineering Student

---

*Developed as a practical assignment to strengthen JavaScript and Node.js programming fundamentals.*