import { faker } from "@faker-js/faker";

export function toCSV(data) {
  const headers = Object.keys(data[0]).join(",");
  const values = data.map((row) => Object.values(row).join(",")).join("\n");
  return `${headers}\n${values}`;
}

export function generateValue(type, fieldName = "") {
  switch (type) {
    case "cds.String":
      if (fieldName.toLowerCase().includes("email")) return faker.internet.email();
      if (fieldName.toLowerCase().includes("name") || fieldName.toLowerCase().includes("author") || fieldName.toLowerCase().includes("by")) return faker.person.fullName();
      return faker.lorem.word();
    case "cds.LargeString":
      return faker.lorem.sentences(2);
    case "cds.Boolean":
      return faker.datatype.boolean();
    case "cds.Integer":
    case "cds.Int16":
    case "cds.Int32":
    case "cds.Int64":
      return faker.number.int({ min: 0, max: 1000 });
    case "cds.Decimal":
    case "cds.Double":
      return faker.number.float({ min: 0, max: 10000, precision: 0.01 });
    case "cds.Date":
      return faker.date.past().toISOString().split("T")[0]; // YYYY-MM-DD
    case "cds.Timestamp":
    case "cds.DateTime":
      return new Date().toISOString();
    case "cds.UUID":
      return faker.string.uuid();
    case "User": // for createdBy/modifiedBy
      return faker.person.fullName();
    default:
      return ""; // fallback for unknown types
  }
}
