// The npm audit gate tolerates only advisories on the reviewed TODO list, and fails once a listed
// advisory is fixed or changes severity, so the list cannot outlive the advisories it names.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { evaluateAudit, parseTodoList, reportedAdvisories } from "./npm-audit-gate.mjs";

const advisory = (id, name, severity = "moderate") => ({
  source: 1, name, dependency: name, title: `${id} title`, url: `https://github.com/advisories/${id}`, severity, range: "<9.0.0",
});
const report = (vulnerabilities) => ({ auditReportVersion: 2, vulnerabilities, metadata: { vulnerabilities: {} } });
const todoEntry = (id, overrides = {}) => ({
  scope: "demo", id, package: "css-what", severity: "moderate", reachedThrough: "svgo > css-select > css-what",
  clearsWhen: "svgo takes css-what ^8", recorded: "2026-12-17", record: "docs/dependency-advisories.md", ...overrides,
});
const todo = (...entries) => parseTodoList({ schema: "sttn.npm-audit-todo-v1", advisories: entries });

const cssWhat = report({
  "css-what": { name: "css-what", severity: "moderate", via: [advisory("GHSA-aaaa-bbbb-cccc", "css-what")] },
  "css-select": { name: "css-select", severity: "moderate", via: ["css-what"] },
});

test("passes when every reported advisory is on the TODO list", () => {
  const result = evaluateAudit({ report: cssWhat, todo: todo(todoEntry("GHSA-aaaa-bbbb-cccc")), scope: "demo", npmStatus: 1 });
  assert.deepEqual(result.problems, []);
  assert.equal(result.passed, true);
  assert.deepEqual(result.tolerated.map(entry => entry.id), ["GHSA-aaaa-bbbb-cccc"]);
});

test("fails on an advisory that is not listed", () => {
  const result = evaluateAudit({ report: cssWhat, todo: todo(), scope: "demo", npmStatus: 1 });
  assert.equal(result.passed, false);
  assert.match(result.problems[0], /GHSA-aaaa-bbbb-cccc \(css-what, moderate\) is not on the TODO list/);
});

test("does not let an entry in another scope tolerate an advisory", () => {
  const result = evaluateAudit({ report: cssWhat, todo: todo(todoEntry("GHSA-aaaa-bbbb-cccc", { scope: "root" })), scope: "demo", npmStatus: 1 });
  assert.equal(result.passed, false);
});

test("does not let an entry for another package tolerate an advisory", () => {
  const result = evaluateAudit({ report: cssWhat, todo: todo(todoEntry("GHSA-aaaa-bbbb-cccc", { package: "svgo" })), scope: "demo", npmStatus: 1 });
  assert.equal(result.passed, false);
  assert.ok(result.problems.some(problem => /no longer reported; remove its TODO entry/.test(problem)));
});

test("fails once a listed advisory is no longer reported", () => {
  const result = evaluateAudit({ report: report({}), todo: todo(todoEntry("GHSA-aaaa-bbbb-cccc")), scope: "demo", npmStatus: 0 });
  assert.equal(result.passed, false);
  assert.deepEqual(result.problems, ["GHSA-aaaa-bbbb-cccc (css-what) is no longer reported; remove its TODO entry"]);
});

test("fails when a listed advisory's severity changes", () => {
  const raised = report({ "css-what": { name: "css-what", severity: "high", via: [advisory("GHSA-aaaa-bbbb-cccc", "css-what", "high")] } });
  const result = evaluateAudit({ report: raised, todo: todo(todoEntry("GHSA-aaaa-bbbb-cccc")), scope: "demo", npmStatus: 1 });
  assert.equal(result.passed, false);
  assert.match(result.problems[0], /is now high, but its TODO entry records moderate/);
});

test("fails on an audit error or a non-zero exit without advisories", () => {
  assert.equal(evaluateAudit({ report: { error: { code: "ENOLOCK" } }, todo: [], scope: "demo", npmStatus: 1 }).passed, false);
  assert.deepEqual(evaluateAudit({ report: report({}), todo: [], scope: "demo", npmStatus: 1 }).problems, ["npm audit exited 1 without reporting an advisory"]);
  assert.equal(evaluateAudit({ report: report({}), todo: [], scope: "demo", npmStatus: 0 }).passed, true);
});

test("collects advisories only from advisory objects, not dependent package names", () => {
  assert.deepEqual(reportedAdvisories(cssWhat).map(entry => `${entry.id} ${entry.package}`), ["GHSA-aaaa-bbbb-cccc css-what"]);
});

test("rejects TODO entries without a reason to clear them or with unknown fields", () => {
  assert.throws(() => todo(todoEntry("GHSA-aaaa-bbbb-cccc", { clearsWhen: " " })), /empty clearsWhen/);
  assert.throws(() => todo({ ...todoEntry("GHSA-aaaa-bbbb-cccc"), waived: "yes" }), /exactly the fields/);
  assert.throws(() => todo(todoEntry("GHSA-aaaa-bbbb-cccc"), todoEntry("GHSA-aaaa-bbbb-cccc")), /listed twice/);
  assert.throws(() => parseTodoList({ schema: "other", advisories: [] }), /schema/);
});

test("keeps the committed TODO list valid and recorded", () => {
  const committed = parseTodoList(JSON.parse(readFileSync(new URL("./npm-audit-todo.json", import.meta.url), "utf8")));
  for (const entry of committed) assert.ok(readFileSync(new URL(`../../${entry.record}`, import.meta.url), "utf8").includes(entry.id), entry.id);
});
