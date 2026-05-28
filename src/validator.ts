/**
 * Stateless input-validation and sanitisation utility.
 * Whitebox metrics: entry-point sanitisation, CC <= 3.
 */

export const MAX_CODE_LENGTH = 50;
export const MAX_REF_LENGTH  = 100;
const SAFE_CODE_RE = /^[A-Za-z0-9\-]+$/;

export function validateAcctCode(code: string): void {
  if (!code || !code.trim()) { throw new Error("Account code must not be empty"); }
  if (code.length > MAX_CODE_LENGTH) { throw new Error(`Code exceeds max length ${MAX_CODE_LENGTH}`); }
  if (!SAFE_CODE_RE.test(code))      { throw new Error("Code contains invalid characters"); }
}

export function validateRef(ref: string): void {
  if (!ref || !ref.trim()) { throw new Error("Ref must not be empty"); }
  if (ref.length > MAX_REF_LENGTH) { throw new Error(`Ref exceeds max length ${MAX_REF_LENGTH}`); }
}

export function validateAmount(amount: number): void {
  if (amount === null || amount === undefined) { throw new Error("Amount must not be null"); }
  if (amount <= 0) { throw new Error("Amount must be greater than zero"); }
}

export function sanitise(raw: string | null | undefined): string {
  if (raw === null || raw === undefined) { return ""; }
  return raw.replace(/[^\w\s\-]/g, "");
}
