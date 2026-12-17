// Assignment 8 object and nested object

let company = {
  name: "Tech Solutions",
  Employees: {
    employee1: { name: "Ali", role: "Developer", salary: 500000 },
    employee2: {
      name: "Waseem ullah",
      role: "Software enginner",
      salary: "1500000",
    },
  },
};

console.log(company.Employees.employee1.role);

console.log(company.Employees.employee2.salary);

console.log(company);

//  product object

let product = {
  id: 101,
  name: "Headphone",
  price: 3500,
};

product.price = 4000;

console.log(product);

// Array and object combine

let student = {
  name: "Ahmed",
  age: 20,
  subjects: ["Maths", "physics", "computer"],
};

console.log(student.subjects);

console.log(student.subjects[1]);

console.log(student);
