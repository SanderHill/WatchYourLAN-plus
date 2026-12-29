import { createSignal } from "solid-js";
import { bkpHosts, Host, setAllHosts } from "./exports";
import { hwName, isPrivateMac } from "./mac";
import { shownName, staticState } from "./static";

// Independent filters; "" means: show everything.
export type Filters = { Iface: string; Known: string; Now: string; Mac: string; Static: string };
const KEY = "filters";
const empty: Filters = { Iface: "", Known: "", Now: "", Mac: "", Static: "" };

function load(): Filters {
  try {
    const f = JSON.parse(localStorage.getItem(KEY) || "{}");
    return { Iface: f.Iface ?? "", Known: f.Known ?? "", Now: f.Now ?? "", Mac: f.Mac ?? "", Static: f.Static ?? "" };
  } catch {
    return { ...empty };
  }
}

export const [filters, setFilters] = createSignal<Filters>(load());

// Not saved: the search only lasts as long as the search box
const [searchText, setSearchText] = createSignal("");

export function setSearch(s: string) {
  setSearchText(s.toLowerCase());
  applyFilters();
}

function matches(h: Host, f: Filters) {
  const state = staticState(h);
  return (f.Iface === "" || h.Iface === f.Iface)
    && (f.Known === "" || String(h.Known) === f.Known)
    && (f.Now === "" || String(h.Now) === f.Now)
    && (f.Mac === "" || isPrivateMac(h.Mac) === (f.Mac === "private"))
    && (f.Static === "" || (f.Static === "other" ? state === "other" : (state !== "") === (f.Static === "yes")));
}

// How many hosts a filter would show, together with the other filters
export function countWith(field: keyof Filters, value: string) {
  const f = { ...filters(), [field]: value };
  return bkpHosts().filter((h) => matches(h, f)).length;
}

export function applyFilters() {
  const f = filters();
  const s = searchText();
  setAllHosts(bkpHosts().filter((h) => matches(h, f) && (s === "" ||
    [shownName(h), h.Iface, h.IP, h.Mac, hwName(h), h.First, h.Date].some((v) => v.toLowerCase().includes(s)))));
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
