/**
 * Bank account entity.
 * Whitebox constraints: CC <= 2 per method, no PII stored.
 */

export enum AccountStatus {
  ACTIVE = "ACTIVE",
  CLOSED = "CLOSED",
}

export class Account {
  private _acctCode: string;
  private _refCode: string;
  private _balance: number;
  private _status: AccountStatus;

  constructor(acctCode: string, refCode: string, balance: number) {
    if (!acctCode) { throw new Error("acctCode must not be empty"); }
    if (!refCode)  { throw new Error("refCode must not be empty"); }
    if (balance < 0) { throw new Error("balance must not be negative"); }
    this._acctCode = acctCode;
    this._refCode  = refCode;
    this._balance  = balance;
    this._status   = AccountStatus.ACTIVE;
  }

  get acctCode(): string  { return this._acctCode; }
  get refCode(): string   { return this._refCode; }
  get balance(): number   { return this._balance; }
  get status(): AccountStatus { return this._status; }

  isActive(): boolean { return this._status === AccountStatus.ACTIVE; }

  setBalance(amount: number): void {
    if (amount < 0) { throw new Error("balance must not be negative"); }
    this._balance = amount;
  }

  close(): void { this._status = AccountStatus.CLOSED; }

  toString(): string {
    return `Account(${this._acctCode}, ${this._balance}, ${this._status})`;
  }
}
