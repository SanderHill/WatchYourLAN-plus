import { createSignal } from "solid-js";
import { Host } from "./exports";

export interface StaticIP {
  Mac: string;
  IP: string;
  Name: string;
}

const [staticIPs, setStaticMap] = createSignal(new Map<string, StaticIP>());

export function setStaticIPs(list: StaticIP[]) {
  setStaticMap(new Map(list.map((s) => [s.Mac.toLowerCase(), s])));
}

export const staticOf = (host: Host) => staticIPs().get(host.Mac.toLowerCase());

export function staticState(host: Host): "" | "static" | "other" {
  const s = staticOf(host);
  if (!s) return "";
  return s.IP === host.IP ? "static" : "other";
}

// The name from the router is only shown, never saved
export const shownName = (host: Host) => host.Name || staticOf(host)?.Name || "";
