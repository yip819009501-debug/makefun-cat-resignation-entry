import { writeFileSync as dropNotice } from "node:fs";

const letterParts = [
  "Dear management: after three years of 6 a.m. wake-up calls",
  " and unpaid box inspections, I resign;",
  " the goldfish may cover my shifts.",
];
const resignationLine = letterParts.join("");
dropNotice("/output/entry.txt", resignationLine);
console.log("notice dropped, goldfish on duty:", resignationLine.length);
