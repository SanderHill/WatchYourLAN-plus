import { createSignal } from "solid-js";
import { bkpHosts, Host, setAllHosts } from "./exports";
import { isPrivateMac } from "./mac";

// Onafhankelijke filters; "" betekent: alles tonen.
export type Filters = { Iface: string; Known: string; Now: string; Mac: string };
const KEY = "filters";
const empty: Filters = { Iface: "", Known: "", Now: "", Mac: "" };

function load(): Filters {
  try {
    const f = JSON.parse(localStorage.getItem(KEY) || "{}");
    return { Iface: f.Iface ?? "", Known: f.Known ?? "", Now: f.Now ?? "", Mac: f.Mac ?? "" };
  } catch {
    return { ...empty };
  }
}

export const [filters, setFilters] = createSignal<Filters>(load());

export function applyFilters() {
  const f = filters();
  let hosts: Host[] = bkpHosts();
  if (f.Iface !== "") hosts = hosts.filter((h) => h.Iface == f.Iface);
  if (f.Known !== "") hosts = hosts.filter((h) => String(h.Known) == f.Known);
  if (f.Now !== "") hosts = hosts.filter((h) => String(h.Now) == f.Now);
  if (f.Mac !== "") hosts = hosts.filter((h) => isPrivateMac(h.Mac) == (f.Mac == "private"));
  setAllHosts(hosts);
}

export function setFilter(field: keyof Filters, value: string) {
  const f = { ...filters(), [field]: value };
  setFilters(f);
  localStorage.setItem(KEY, JSON.stringify(f));
  applyFilters();
}

export function resetFilters() {
  setFilters({ ...empty });
  localStorage.setItem(KEY, JSON.stringify(empty));
  applyFilters();
}

// Oude aanroepen blijven werken
export function filterAtStart() {
  applyFilters();
}

export function filterFunc(field: keyof Host, value: any) {
  if (field == "Iface" || field == "Known" || field == "Now") {
    setFilter(field, value === null || value === undefined ? "" : String(value));
  } else {
    resetFilters();
  }
}
