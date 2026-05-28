import { validateAcctCode, validateRef, validateAmount, sanitise, MAX_CODE_LENGTH, MAX_REF_LENGTH } from "../src/validator";

describe("validateAcctCode", () => {
  test("valid passes", () => { expect(() => validateAcctCode("ACC-001")).not.toThrow(); });
  test("empty throws", () => { expect(() => validateAcctCode("")).toThrow(); });
  test("at max length passes", () => { expect(() => validateAcctCode("A".repeat(MAX_CODE_LENGTH))).not.toThrow(); });
  test("over max throws", () => { expect(() => validateAcctCode("A".repeat(MAX_CODE_LENGTH + 1))).toThrow(); });
  test("special chars throws", () => { expect(() => validateAcctCode("ACC 001!")).toThrow(); });
});

describe("validateRef", () => {
  test("valid passes", () => { expect(() => validateRef("REF-X")).not.toThrow(); });
  test("empty throws", () => { expect(() => validateRef("")).toThrow(); });
  test("over max throws", () => { expect(() => validateRef("R".repeat(MAX_REF_LENGTH + 1))).toThrow(); });
});

describe("validateAmount", () => {
  test("positive passes", () => { expect(() => validateAmount(1)).not.toThrow(); });
  test("zero throws", () => { expect(() => validateAmount(0)).toThrow(); });
  test("negative throws", () => { expect(() => validateAmount(-5)).toThrow(); });
});

describe("sanitise", () => {
  test("clean string unchanged", () => { expect(sanitise("Hello World")).toBe("Hello World"); });
  test("strips special chars", () => { expect(sanitise("Hello<script>")).not.toContain("<"); });
  test("null returns empty", () => { expect(sanitise(null)).toBe(""); });
});
