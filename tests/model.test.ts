import { Account, AccountStatus } from "../src/model";

describe("Account constructor", () => {
  test("valid args creates active account", () => {
    const a = new Account("T-01", "REF-A", 100);
    expect(a.acctCode).toBe("T-01");
    expect(a.status).toBe(AccountStatus.ACTIVE);
    expect(a.isActive()).toBe(true);
  });
  test("empty code throws", () => { expect(() => new Account("", "REF-A", 100)).toThrow(); });
  test("empty ref throws",  () => { expect(() => new Account("T-01", "", 100)).toThrow(); });
  test("negative balance throws", () => { expect(() => new Account("T-01", "REF-A", -1)).toThrow(); });
  test("zero balance allowed", () => { expect(new Account("T-01", "REF-A", 0).balance).toBe(0); });
});

describe("Account mutations", () => {
  let a: Account;
  beforeEach(() => { a = new Account("T-01", "REF-A", 200); });
  test("setBalance positive", () => { a.setBalance(300); expect(a.balance).toBe(300); });
  test("setBalance negative throws", () => { expect(() => a.setBalance(-10)).toThrow(); });
  test("close changes status", () => { a.close(); expect(a.isActive()).toBe(false); });
  test("toString contains code", () => { expect(a.toString()).toContain("T-01"); });
});
