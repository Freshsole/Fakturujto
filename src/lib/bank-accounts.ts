import type { Supplier, SupplierBankAccount } from "./types";
import { formatIbanSpaced } from "./czech-iban";

export function newBankAccountId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `acc-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function emptyBankAccount(): SupplierBankAccount {
  return { id: newBankAccountId(), label: "", bankAccount: "", iban: "", swift: "" };
}

function isBlank(a: SupplierBankAccount): boolean {
  return !a.bankAccount.trim() && !a.iban.trim() && !a.swift.trim() && !a.label.trim();
}

/**
 * Bankovní spojení z profilu. Starší profily mají jen bankAccount/iban/swift — z nich se
 * složí jeden (výchozí) účet. Vrací vždy aspoň jednu položku.
 */
export function supplierBankAccounts(s: Supplier): SupplierBankAccount[] {
  if (s.bankAccounts && s.bankAccounts.length > 0) return s.bankAccounts;
  return [
    {
      id: "main",
      label: "",
      bankAccount: s.bankAccount,
      iban: s.iban,
      swift: s.swift,
    },
  ];
}

/** Uloží seznam účtů do profilu: prázdné řádky zahodí a první účet zrcadlí do bankAccount/iban/swift. */
export function withBankAccounts(s: Supplier, accounts: SupplierBankAccount[]): Supplier {
  const kept = accounts.filter((a) => !isBlank(a));
  const primary = kept[0];
  return {
    ...s,
    bankAccounts: kept,
    bankAccount: primary?.bankAccount ?? "",
    iban: primary?.iban ?? "",
    swift: primary?.swift ?? "",
  };
}

/** Na fakturu se zkopíruje jen vybraný účet. */
export function applyBankAccount(s: Supplier, a: SupplierBankAccount): Supplier {
  return { ...s, bankAccount: a.bankAccount, iban: a.iban, swift: a.swift };
}

export function sameBankAccount(s: Supplier, a: SupplierBankAccount): boolean {
  const norm = (v: string) => v.replace(/\s/g, "").toUpperCase();
  return norm(s.bankAccount) === norm(a.bankAccount) && norm(s.iban) === norm(a.iban);
}

export function bankAccountOptionLabel(a: SupplierBankAccount): string {
  const number = a.bankAccount.trim() || (a.iban.trim() ? formatIbanSpaced(a.iban) : "");
  const label = a.label.trim();
  if (label && number) return `${label} · ${number}`;
  return label || number || "Nevyplněný účet";
}
