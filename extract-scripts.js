const fs = require("fs");

// 1️⃣ Read the Postman CLI report
const report = JSON.parse(fs.readFileSync("script-report.json"));

// 2️⃣ Map executions safely
const scriptResults = (report.run?.executions || []).map((e) => {
  return {
    request: e.requestExecuted?.name || "Unnamed Request",
    assertions: (e.tests || []).map((t) => ({
      name: t.name || "Unnamed Assertion",
      status: t.status === "passed" ? "PASS" : "FAIL",
    })),
  };
});

// 3️⃣ Write filtered report
fs.writeFileSync(
  "script-only-report.json",
  JSON.stringify(scriptResults, null, 2),
);

console.log("script-only-report.json generated ✅");
