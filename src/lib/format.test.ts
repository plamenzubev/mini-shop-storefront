import { describe, expect, it } from "vitest";
import { formatCurrency } from "./format";

describe("formatCurrency", () => {
  it("formats whole dollar amounts without decimals", () => {
    expect(formatCurrency(89)).toBe("$89");
  });

  it("formats zero", () => {
    expect(formatCurrency(0)).toBe("$0");
  });
});
