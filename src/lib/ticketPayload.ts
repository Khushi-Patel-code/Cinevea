export function ticketPayload(reference: string): string {
  // Encode the booking reference and seat label in the QR code.
  return JSON.stringify({
    format: "cinevea.prototype-ticket.v1",
    reference,
    prototype: true,
  });
}
