import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();

test("api.buildQueryString omits empty values and trims params", () => {
  const code = fs.readFileSync(path.join(ROOT, "assets/js/api.js"), "utf8");
  const ctx = { window: {}, URLSearchParams, console, AbortController, setTimeout, clearTimeout };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(code, ctx);
  const qs = ctx.api.buildQueryString({ status: " assigned ", priority: "", unused: null });
  assert.equal(qs, "?status=assigned");
});

test("FormValidator.getPasswordStrength classifies weak and strong passwords", () => {
  const cfgCode = fs.readFileSync(path.join(ROOT, "assets/js/config.js"), "utf8");
  const formCode = fs.readFileSync(path.join(ROOT, "assets/js/modules/form.js"), "utf8");
  const ctx = { window: {}, console, URLSearchParams };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(cfgCode, ctx);
  vm.runInContext(formCode, ctx);
  assert.equal(ctx.FormValidator.getPasswordStrength("abc").label, "Weak");
  assert.equal(ctx.FormValidator.getPasswordStrength("Str0ng!Pass").label, "Strong");
});
