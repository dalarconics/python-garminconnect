import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pagePath = path.resolve(__dirname, "..", "..", "app", "(dashboard)", "page.tsx");
const content = fs.readFileSync(pagePath, "utf-8");

test("Hoy: tarjetas Mes y Mes anterior bajo TodayCard", () => {
  assert.match(content, /MonthPeriodCard/);
  assert.match(content, /fetchHomeMonthPeriods/);
  assert.match(content, /currentMonth\.title/);
  assert.match(content, /previousMonth\.title/);
  const todayIdx = content.indexOf("<TodayCard");
  const mesIdx = content.indexOf("monthPeriods.currentMonth");
  assert.ok(todayIdx >= 0 && mesIdx > todayIdx, "Mes debe ir después de TodayCard");
});
