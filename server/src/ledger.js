// Simple in-memory "blockchain" ledger for demo purposes.
export const ledger = new Map(); // id -> { sha256, status, meta, offchain }
export function put(id, rec) { ledger.set(id, rec); }
export function get(id) { return ledger.get(id) || null; }
export function all() {
  return Object.fromEntries(ledger.entries());
}
