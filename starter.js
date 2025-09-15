// generate-sample-data.js
import { faker } from "@faker-js/faker";
import fs from "fs";

// Define a mock entity schema
const entities = {
  Customers: {
    ID: "UUID",
    name: "String",
    email: "String",
    birthdate: "Date",
    age: "Integer",
  },
};

// Generate sample data for Customers
function generateData(entity, count = 10) {
  const schema = entities[entity];
  const rows = [];

  for (let i = 0; i < count; i++) {
    const row = {};
    for (const [field, type] of Object.entries(schema)) {
      switch (type) {
        case "UUID":
          row[field] = faker.string.uuid();
          break;
        case "String":
          row[field] = faker.person.fullName();
          break;
        case "Date":
          row[field] = faker.date.past().toISOString().split("T")[0];
          break;
        case "Integer":
          row[field] = faker.number.int({ min: 18, max: 70 });
          break;
        default:
          row[field] = "";
      }
    }
    rows.push(row);
  }
  return rows;
}

// Convert to CSV
function toCSV(data) {
  const headers = Object.keys(data[0]).join(",");
  const values = data.map((row) => Object.values(row).join(",")).join("\n");
  return `${headers}\n${values}`;
}

// Write to file
const customers = generateData("Customers", 10);
const csvContent = toCSV(customers);
fs.writeFileSync("db/data/Customers.csv", csvContent, "utf8");

console.log("✅ Sample data generated for Customers");
