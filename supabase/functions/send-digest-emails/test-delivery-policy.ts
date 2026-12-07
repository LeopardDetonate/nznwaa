// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/** The legacy scheduler stays disabled after cutover; only an admin's own preview may run. */
export function skipLegacyDelivery(live: boolean, testEmail: string | null, adminEmail: string | null): boolean {
  return live && !(testEmail && adminEmail && testEmail === adminEmail);
}