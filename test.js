"use strict";
/* Real Node tests: load the actual PARTS data and quiz logic out of index.html. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const m = html.match(/<script>([\s\S]*?)<\/script>/);
assert(m, "index.html must contain a script block");
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(m[1] + "\n;this.PARTS=PARTS;this.QUIZ_ROUNDS=QUIZ_ROUNDS;this.scoreAnswer=scoreAnswer;this.pickOptions=pickOptions;this.quizGrade=quizGrade;", sandbox);
const { PARTS, QUIZ_ROUNDS, scoreAnswer, pickOptions, quizGrade } = sandbox;

let passed = 0;
function test(name, fn) { fn(); passed++; console.log("ok - " + name); }

test("at least 14 parts", () => assert(PARTS.length >= 14, PARTS.length));
test("exactly the 16 planned parts", () => assert.strictEqual(PARTS.length, 16));

const required = ["derrick","crown-block","traveling-block","top-drive","drawworks","mud-pumps","mud-tanks","shale-shaker","bop-stack","choke-manifold","drill-pipe","drill-bit","doghouse","flare-line","accumulator"];
for (const id of required) test("required part present: " + id, () => assert(PARTS.some(p => p.id === id)));

test("ids are unique", () => assert.strictEqual(new Set(PARTS.map(p => p.id)).size, PARTS.length));
test("numbers are unique and 1..16", () => {
  assert.strictEqual(JSON.stringify(Array.from(PARTS.map(p => p.n)).sort((a,b)=>a-b)), JSON.stringify(Array.from({length:16},(_,i)=>i+1)));
});
for (const p of PARTS) {
  test(p.id + " has Arabic name", () => assert(/[\u0600-\u06FF]/.test(p.ar) && p.ar.length > 2));
  test(p.id + " has English name", () => assert(/[A-Za-z]{3}/.test(p.en)));
  test(p.id + " has Arabic job description", () => assert(p.jobAr.length > 30));
  test(p.id + " has English job description", () => assert(p.jobEn.length > 30));
  test(p.id + " has Arabic safety note", () => assert(p.safeAr.length > 20));
  test(p.id + " has English safety note", () => assert(p.safeEn.length > 20));
  test(p.id + " is a clickable SVG group in the diagram", () =>
    assert(html.includes('class="part" data-id="' + p.id + '"'), p.id));
}
test("every SVG part group has data in PARTS", () => {
  const ids = [...html.matchAll(/class="part" data-id="([^"]+)"/g)].map(x => x[1]);
  assert.strictEqual(ids.length, PARTS.length);
  for (const id of ids) assert(PARTS.some(p => p.id === id), id);
});
test("RTL/LTR toggle present", () => {
  assert(html.includes('dir="rtl"')); assert(html.includes('lang==="ar"?"rtl":"ltr"'));
});
test("search, tour and quiz UI present", () => {
  for (const id of ["search","tourCard","quizCard","partList","detailCard"]) assert(html.includes('id="' + id + '"'), id);
});
test("quiz rounds = 10 and within part count", () => { assert.strictEqual(QUIZ_ROUNDS, 10); assert(QUIZ_ROUNDS <= PARTS.length); });
test("correct answer scores +10", () => assert.strictEqual(scoreAnswer("derrick", "derrick", 30), 40));
test("wrong answer scores +0", () => assert.strictEqual(scoreAnswer("derrick", "bop-stack", 30), 30));
test("pickOptions returns 4 unique options including target", () => {
  for (const p of PARTS) {
    const opts = pickOptions(p, PARTS, () => 0.42);
    assert.strictEqual(opts.length, 4);
    assert.strictEqual(new Set(opts.map(o => o.id)).size, 4);
    assert(opts.some(o => o.id === p.id));
  }
});
test("pickOptions is deterministic with a seeded rng", () => {
  const a = pickOptions(PARTS[0], PARTS, () => 0.1).map(p => p.id);
  const b = pickOptions(PARTS[0], PARTS, () => 0.1).map(p => p.id);
  assert.strictEqual(JSON.stringify(a), JSON.stringify(b));
});
test("grade thresholds", () => {
  assert.strictEqual(quizGrade(100, 10), "expert");
  assert.strictEqual(quizGrade(90, 10), "expert");
  assert.strictEqual(quizGrade(60, 10), "good");
  assert.strictEqual(quizGrade(30, 10), "fair");
  assert.strictEqual(quizGrade(0, 10), "keep");
});
test("no external resources (works offline, single file)", () => {
  assert(!/src="https?:/.test(html) && !/href="https?:/.test(html));
});
test("responsive viewport meta present", () => assert(html.includes('name="viewport"')));

console.log("\n" + passed + " tests passed");
