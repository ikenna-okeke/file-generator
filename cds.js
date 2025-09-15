import cds from "@sap/cds";

import { toCSV, generateValue } from "./util.js";

import fs from "fs";

const model = await cds.load("*");
const defs = model.definitions;

for (const [name, def] of Object.entries(defs)) {
  // skip SAP/CDS/common entities
  if (
    name.includes("sap") ||
    name.includes("cds") ||
    name.includes("Language") ||
    name.includes("Currency") ||
    name.includes("Country") ||
    name.includes("Timezone") ||
    name.includes("cuid") ||
    name.includes("managed") ||
    name.includes("temporal") ||
    name.includes("User")
  )
    continue;

  console.log(`📚 Generating CSV for: ${name}`);

  const fields = Object.entries(def.elements);
  const rows = [];

  // Generate 10 sample rows (change the number as needed)
  for (let i = 0; i < 10; i++) {
    const row = {};
    for (const [field, info] of fields) {
      row[field] = generateValue(info.type, field);
    }
    rows.push(row);
  }

  const csv = toCSV(rows);
  fs.mkdirSync("db/csv", { recursive: true });
  fs.writeFileSync(`db/csv/${name}.csv`, csv, "utf8");

  console.log(`✅ CSV created: db/csv/${name}.csv`);
}
