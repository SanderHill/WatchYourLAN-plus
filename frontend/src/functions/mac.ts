import { Host } from "./exports";

// Locally administered address: second hex digit is 2, 6, A or E.
// Phones, tablets and VR headsets use these as private (random) addresses.
export function isPrivateMac(mac: string) {
  return /^[0-9a-f][26ae]/i.test(mac);
}

export function hwName(host: Host) {
  return isPrivateMac(host.Mac) && host.Hw.startsWith("(Unknown") ? "Random MAC" : host.Hw;
}
