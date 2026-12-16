import { z } from "zod";

export const invoiceSchema = z.object({
  number: z.string(),
  issuerName: z.string(),
  issuerAddress: z.string(),
  issuedAt: z.iso.datetime(),
});

export function issueCommercialInvoice(reference: string, issuedAt: string) {
  if (process.env.BILLING_DOCUMENT_MODE !== "commercial-invoice") return undefined;
  const issuerName = process.env.BILLING_ISSUER_NAME?.trim();
  const issuerAddress = process.env.BILLING_ISSUER_ADDRESS?.trim();
  if (!issuerName || !issuerAddress) return undefined;
  return invoiceSchema.parse({
    number: `INV-${reference.slice(3).toUpperCase()}`,
    issuerName, issuerAddress, issuedAt,
  });
}
