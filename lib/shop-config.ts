/**
 * Shop settings. Change these to suit how you sell and ship.
 * Amounts are in Indian rupees.
 */
export const SHOP = {
  /** WhatsApp number for orders: country code + number, digits only (no +, spaces or dashes). */
  whatsappNumber: "919999999999", // TODO: replace with the real number
  /** Email shown for order questions. */
  email: "hello@designbyritika.com",

  shipping: {
    /** Prints & stickers within India: flat fee, free above the threshold. */
    indiaFlat: 99,
    indiaFreeAbove: 1500,
    /** Prints & stickers shipped outside India: flat fee. */
    international: 1200,
    /**
     * Originals: shipping is free within India (insured courier). Outside India
     * they're quoted individually, so online payment is switched off and buyers
     * order on WhatsApp instead.
     */
    originalsIndia: 0,
  },
};

export type ShipTo = "IN" | "INTL";

export type LineInput = { id: string; variant: string; qty: number };
