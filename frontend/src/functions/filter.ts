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

export function applyFilters() {
  const f = filters();
  let hosts: Host[] = bkpHosts();
  if (f.Iface !== "") hosts = hosts.filter((h) => h.Iface == f.Iface);
  if (f.Known !== "") hosts = hosts.filter((h) => String(h.Known) == f.Known);
  if (f.Now !== "") hosts = hosts.filter((h) => String(h.Now) == f.Now);
  if (f.Mac !== "") hosts = hosts.filter((h) => isPrivateMac(h.Mac) == (f.Mac == "private"));
  if (f.Static === "yes") hosts = hosts.filter((h) => staticState(h) !== "");
  if (f.Static === "no") hosts = hosts.filter((h) => staticState(h) === "");
  if (f.Static === "other") hosts = hosts.filter((h) => staticState(h) === "other");
  const s = searchText();
  if (s !== "") hosts = hosts.filter((h) =>
    [shownName(h), h.Iface, h.IP, h.Mac, hwName(h), h.First, h.Date].some((v) => v.toLowerCase().includes(s)));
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
