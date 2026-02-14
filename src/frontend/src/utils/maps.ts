/**
 * Generate a Google Maps search URL for a given address.
 * Opens in a new tab/window for navigation.
 */
export function getMapsUrl(address: string): string {
  const encodedAddress = encodeURIComponent(address);
  return `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
}
