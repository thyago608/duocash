export const PAYMENT_METHODS = {
  credit_cora: "Crédito (Cora)",
  debit_cora: "Débito (Cora)",
  debit_santander: "Débito (Santander)",
  debit_picpay: "Débito (PicPay)",
  debit_mercadopago: "Débito (MercadoPago)",
} as const;

export type PaymentMethod = keyof typeof PAYMENT_METHODS;

export function expensePaymentMethod(expense: { paymentMethod: PaymentMethod | null; onCreditCard: boolean }): PaymentMethod | null {
  return expense.paymentMethod ?? (expense.onCreditCard ? "credit_cora" : null);
}
