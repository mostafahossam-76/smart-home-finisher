// Shows a price the same way on every screen, e.g. "EGP 12,500".
export function formatPrice(value: number): string {
  return `EGP ${Math.round(value).toLocaleString('en-US')}`;
}
