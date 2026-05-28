import { AccountService } from "../src/service";

const ACCT_A = "SVC-001", ACCT_B = "SVC-002";
const REF_A = "CODE-A", REF_B = "CODE-B";

describe("createAccount", () => {
  let svc: AccountService;
  beforeEach(() => { svc = new AccountService(); });
  test("returns active account", () => { expect(svc.createAccount(ACCT_A, REF_A, 500).isActive()).toBe(true); });
  test("duplicate throws", () => { svc.createAccount(ACCT_A, REF_A, 100); expect(() => svc.createAccount(ACCT_A, REF_B, 50)).toThrow(); });
  test("empty code throws", () => { expect(() => svc.createAccount("", REF_A, 100)).toThrow(); });
});

describe("deposit/withdraw", () => {
  let svc: AccountService;
  beforeEach(() => { svc = new AccountService(); svc.createAccount(ACCT_A, REF_A, 100); });
  test("deposit increases balance", () => { svc.deposit(ACCT_A, 50); expect(svc.findAccount(ACCT_A)!.balance).toBe(150); });
  test("zero deposit throws", () => { expect(() => svc.deposit(ACCT_A, 0)).toThrow(); });
  test("withdraw decreases balance", () => { svc.withdraw(ACCT_A, 40); expect(svc.findAccount(ACCT_A)!.balance).toBe(60); });
  test("overdraft throws", () => { expect(() => svc.withdraw(ACCT_A, 200)).toThrow(); });
  test("closed account throws", () => { svc.closeAccount(ACCT_A); expect(() => svc.withdraw(ACCT_A, 10)).toThrow(); });
});

describe("transfer", () => {
  let svc: AccountService;
  beforeEach(() => { svc = new AccountService(); svc.createAccount(ACCT_A, REF_A, 200); svc.createAccount(ACCT_B, REF_B, 50); });
  test("moves funds", () => { svc.transfer(ACCT_A, ACCT_B, 100); expect(svc.findAccount(ACCT_A)!.balance).toBe(100); });
  test("insufficient throws", () => { expect(() => svc.transfer(ACCT_A, ACCT_B, 500)).toThrow(); });
});

describe("batchDeposit / totals", () => {
  let svc: AccountService;
  beforeEach(() => { svc = new AccountService(); svc.createAccount(ACCT_A, REF_A, 100); svc.createAccount(ACCT_B, REF_B, 50); });
  test("empty dict no change", () => { svc.batchDeposit({}); expect(svc.findAccount(ACCT_A)!.balance).toBe(100); });
  test("multiple deposits", () => { svc.batchDeposit({ [ACCT_A]: 10, [ACCT_B]: 20 }); expect(svc.findAccount(ACCT_B)!.balance).toBe(70); });
  test("empty returns 0 total", () => { expect(new AccountService().getTotalBalance()).toBe(0); });
  test("sums active only", () => { svc.closeAccount(ACCT_B); expect(svc.getTotalBalance()).toBe(100); });
  test("findActiveCodes excludes closed", () => { svc.closeAccount(ACCT_B); expect(svc.findActiveCodes()).not.toContain(ACCT_B); });
});
