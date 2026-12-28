const fs = require("fs");
const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const result = text.replace(/([^\n])([^\n])/gu, function (match, first, second) {
  return second+first;
});
fs.writeFileSync("/output/" + file.slice(0, -3) + ".out", result);
