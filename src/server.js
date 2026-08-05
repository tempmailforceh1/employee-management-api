const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let employees = [
  {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    department: "HR",
    salary: 50000,
  },
  {
    id: 2,
    name: "Bob",
    email: "bob@example.com",
    department: "IT",
    salary: 70000,
  },
];

/*
====================================
Implemented APIs
====================================
*/

// Health Check
app.get("/", (req, res) => {
  res.json({
    message: "Employee Management API",
    version: "1.0.0",
  });
});

// Get All Employees
app.get("/employees", (req, res) => {
  res.status(200).json(employees);
});

// Get Employee By ID
app.get("/employees/:id", (req, res) => {
  const id = Number(req.params.id);


  const employee = employees.find((emp) => emp.id == id);
  if (!employee) {
    return res.status(404).json({
      message: "Employee not found",
    });
  }

  res.json(employee);
});

// Create Employee
app.post("/employees", (req, res) => {
  const { name, email, department, salary } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Name and Email are required",
    });
  }

  const employee = {
    id: Date.now(),
    name,
    email,
    department,
    salary,
  };

  employees.push(employee);

  res.status(201).json({
    message: "Employee created successfully",
    employee,
  });
});

/*
====================================
TODO APIs
====================================
*/

// TODO
app.put("/employees/:id", (req, res) => {
  const id=parseInt(req.params.id);
  if(isNaN(id)){
    return res.status(404).json({
      message:"Invalid employee id"
    })
  }
  const updateddata=req.body;
  if(updateddata.salary <=0 || typeof updateddata.salary !== "number"){
    return res.status(400).json({
      message:"Salary must be a positive number"
    })
  }
  const employee=employees.find(emp=>emp.id==id);
  if(!employee){
    return res.status(404).json({
      message:"Employee not found"
    })
  }
  employee.name=updateddata.name||employee.name;
  employee.email=updateddata.email||employee.email;
  employee.department=updateddata.department||employee.department;
  employee.salary=updateddata.salary||employee.salary;

return res.status(200).json({
    message: "Employee updated successfully",
    employee: employee,
  });

  res.status(501).json({
    message: "TODO: Implement Update Employee API",
  });
});

// TODO
app.delete("/employees/:id", (req, res) => {
  // TODO:
  // Delete employee by id

  res.status(501).json({
    message: "TODO: Implement Delete Employee API",
  });
});

// TODO
app.get("/employees/search", (req, res) => {
  // TODO:
  // Search employee by name

  res.status(501).json({
    message: "TODO: Implement Search API",
  });
});

// TODO
app.get("/employees/filter", (req, res) => {
  // TODO:
  // Filter by department

  res.status(501).json({
    message: "TODO: Implement Filter API",
  });
});

// TODO
app.get("/employees/export", (req, res) => {
  // TODO:
  // Export employees as CSV

  res.status(501).json({
    message: "TODO: Implement Export API",
  });
});

// TODO
app.post("/employees/upload", (req, res) => {
  // TODO:
  // Upload profile picture

  res.status(501).json({
    message: "TODO: Implement Upload API",
  });
});

// TODO
app.post("/login", (req, res) => {
  // TODO:
  // Authenticate user
  // Generate JWT Token

  res.status(501).json({
    message: "TODO: Implement Login API",
  });
});

// TODO
app.post("/register", (req, res) => {
  // TODO:
  // Register User

  res.status(501).json({
    message: "TODO: Implement Register API",
  });
});

// TODO
app.get("/dashboard", (req, res) => {
  // TODO:
  // Return analytics

  res.status(501).json({
    message: "TODO: Implement Dashboard API",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
