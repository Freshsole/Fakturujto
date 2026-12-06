export type SupplierBankAccount = {
  id: string;
  /** Volitelný název pro výběr na faktuře, např. „EUR účet“. */
  label: string;
  bankAccount: string;
  iban: string;
  swift: string;
};

export type Supplier = {
  name: string;
  address: string;
  ico: string;
  neplavecDph: boolean;
  bankAccount: string;
  iban: string;
  swift: string;
  /**
   * Všechna bankovní spojení z profilu; první je výchozí a zrcadlí se do bankAccount/iban/swift.
   * Na uložené faktuře se nepoužívá — tam platí jen bankAccount/iban/swift vybraného účtu.
   */
  bankAccounts?: SupplierBankAccount[];
  email: string;
  phone: string;
  web: string;
};

export type Buyer = {
  name: string;
  address: string;
  ico: string;
  dic: string;
};

export type LineItem = {
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  /** Barevný pruh vlevo na faktuře (jako „Odměny“ ve šabloně) */
  highlighted?: boolean;
};

export type InvoiceStatus = "paid" | "unpaid";

export type Invoice = {
  id?: number;
  supplier: Supplier;
  buyer: Buyer;
  number: string;
  constantSymbol: string;
  issueDate: string;
  dueDate: string;
  paymentMethod: string;
  lineItems: LineItem[];
  status: InvoiceStatus;
};

export type StoredInvoice = Invoice & { id: number };
