/**
 * Core business-logic service for bank account operations.
 */
import { Account } from "./model";
import { validateAcctCode, validateRef, validateAmount } from "./validator";

export class AccountService {
  private _accounts: Map<string, Account> = new Map();

  createAccount(acctCode: string, refCode: string, balance: number): Account {
    validateAcctCode(acctCode);
    validateRef(refCode);
    if (this._accounts.has(acctCode)) { throw new Error(`Account '${acctCode}' already exists`); }
    const account = new Account(acctCode, refCode, balance);
    this._accounts.set(acctCode, account);
    return account;
  }

  deposit(acctCode: string, amount: number): void {
    validateAcctCode(acctCode);
    validateAmount(amount);
    const account = this._getActive(acctCode);
    account.setBalance(account.balance + amount);
  }

  withdraw(acctCode: string, amount: number): void {
    validateAcctCode(acctCode);
    validateAmount(amount);
    const account = this._getActive(acctCode);
    if (amount > account.balance) { throw new Error("Insufficient balance"); }
    account.setBalance(account.balance - amount);
  }

  transfer(fromCode: string, toCode: string, amount: number): void {
    validateAmount(amount);
    const src = this._getActive(fromCode);
    const dst = this._getActive(toCode);
    if (amount > src.balance) { throw new Error("Insufficient balance for transfer"); }
    src.setBalance(src.balance - amount);
    dst.setBalance(dst.balance + amount);
  }

  closeAccount(acctCode: string): void {
    validateAcctCode(acctCode);
    this._getActive(acctCode).close();
  }

  findAccount(acctCode: string): Account | null {
    return this._accounts.get(acctCode) ?? null;
  }

  getTotalBalance(): number {
    let total = 0;
    for (const account of this._accounts.values()) {
      if (account.isActive()) { total += account.balance; }
    }
    return total;
  }

  findActiveCodes(): string[] {
    const active: string[] = [];
    for (const [code, account] of this._accounts.entries()) {
      if (account.isActive()) { active.push(code); }
    }
    return active;
  }

  batchDeposit(deposits: Record<string, number>): void {
    for (const [code, amt] of Object.entries(deposits)) {
      if (this._accounts.has(code) && this._accounts.get(code)!.isActive() && amt > 0) {
        const acc = this._accounts.get(code)!;
        acc.setBalance(acc.balance + amt);
      }
    }
  }

  private _getActive(acctCode: string): Account {
    const account = this._accounts.get(acctCode);
    if (!account) { throw new Error(`Account '${acctCode}' not found`); }
    if (!account.isActive()) { throw new Error(`Account '${acctCode}' is closed`); }
    return account;
  }
}
