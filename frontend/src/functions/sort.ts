import { createSignal } from "solid-js";
import { bkpHosts, Host, setBkpHosts } from "./exports";
import { applyFilters } from "./filter";
import { hwName } from "./mac";
import { shownName } from "./static";

export type SortField = "Name" | "Iface" | "IP" | "Mac" | "Hw" | "First" | "Date" | "Known" | "Now";
type Sort = { field: SortField; asc: boolean };

const KEY = "sort";

function load(): Sort {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "");
    return { field: s.field, asc: s.asc };
  } catch {
    return { field: "IP", asc: true };
  }
}

export const [sort, setSort] = createSignal<Sort>(load());

export function sortBy(field: SortField) {
  const s = { field, asc: sort().field === field ? !sort().asc : true };
  setSort(s);
  localStorage.setItem(KEY, JSON.stringify(s));
  applySort();
}

// Unknown hosts stay on top, unless the list is sorted by that column itself
export function applySort() {
  const { field, asc } = sort();
  setBkpHosts([...bkpHosts()].sort((a, b) =>
    (field === "Known" ? 0 : a.Known - b.Known)
    || compare(value(a, field), value(b, field)) * (asc ? 1 : -1)
    || compare(numIP(a), numIP(b))));
  applyFilters();
}

function value(host: Host, field: SortField) {
  switch (field) {
    case "IP": return numIP(host);
    case "Name": return shownName(host).toLowerCase();
    case "Hw": return hwName(host).toLowerCase();
    default: return host[field];
  }
}

function compare<T>(a: T, b: T) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function numIP(host: Host) {
  return Number(host.IP.split(".").map((num) => num.padStart(3, "0")).join(""));
}
