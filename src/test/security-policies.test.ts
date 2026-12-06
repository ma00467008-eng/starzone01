import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const migration = readFileSync(
  "drizzle/migrations/0012_narrow_public_content_reads.sql",
  "utf8",
);

function policyPredicate(name: string) {
  const match = migration.match(
    new RegExp(`CREATE POLICY "read ${name}"[\\s\\S]*?USING \\(([\\s\\S]*?)\\);`),
  );
  return match?.[1]?.trim() ?? "";
}

describe("public database read rules", () => {
  it("limits editable text to known user-facing labels", () => {
    const predicate = policyPredicate("content");

    expect(predicate).not.toBe("");
    expect(predicate).not.toMatch(/^true$/i);
    expect(predicate).toContain("'auth.login'");
    expect(predicate).toContain("'game.win'");
    expect(predicate).not.toContain("'internal.secret'");
  });

  it("limits public settings to the four public-page settings", () => {
    const predicate = policyPredicate("settings");

    expect(predicate).not.toBe("");
    for (const key of ["announcement", "coins", "site", "social"]) {
      expect(predicate).toContain(`'${key}'`);
    }
    expect(predicate).not.toContain("'signup_bonus'");
  });
});