export enum Currency {
  USD = "USD",
  EUR = "EUR",
  GBP = "GBP",
}

export const CURRENCY_INFO: Record<Currency, { symbol: string; name: string }> = {
  [Currency.USD]: { symbol: "$", name: "US Dollar" },
  [Currency.EUR]: { symbol: "€", name: "Euro" },
  [Currency.GBP]: { symbol: "£", name: "British Pound" },
}
