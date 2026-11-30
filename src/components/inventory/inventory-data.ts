export type InventoryRow = { item: string; vendor: string; loc: string; lot: string; exp: string; qty: number; min: number };
export const INVENTORY_PREPREG_ROW: InventoryRow = { item: "Carbon fiber prepreg, 1m roll", vendor: "Rock West Composites", loc: "Freezer B / Shelf 3", lot: "CF-0412", exp: "2027-02-15", qty: 8, min: 4 };
export const INVENTORY_ROWS: InventoryRow[] = [
  { item: "Luer lock connectors, female", vendor: "McMaster-Carr", loc: "Warehouse A / Rack 3 / Bin 12", lot: "—", exp: "—", qty: 1840, min: 500 },
  { item: "Loctite 4011 medical adhesive, 20g", vendor: "Grainger", loc: "Flammables cabinet 1", lot: "LT-23118", exp: "2026-12-09", qty: 6, min: 4 },
  { item: "AZ 1512 photoresist, 500mL", vendor: "Digi-Key", loc: "Cleanroom / Shelf 4", lot: "SW-0912", exp: "2028-05", qty: 9, min: 10 },
  { item: "Fetal bovine serum, 500mL", vendor: "Grainger", loc: "Freezer B / Shelf 2", lot: "DP-4471", exp: "2026-12-20", qty: 12, min: 6 },
  { item: "Harmonic drive gearbox, 50:1", vendor: "McMaster-Carr", loc: "Robotics bay / Drawer 2", lot: "—", exp: "—", qty: 4, min: 2 },
  { item: "150mm silicon wafers", vendor: "Uline", loc: "Wafer storage / Shelf 1", lot: "—", exp: "—", qty: 300, min: 200 },
  { item: "Isopropyl alcohol 99%, 1gal", vendor: "Grainger", loc: "Flammables cabinet 1", lot: "IP-7720", exp: "2027-03", qty: 3, min: 4 },
  { item: "Nitrile gloves, M", vendor: "Uline", loc: "Clean room / Shelf 1", lot: "NG-4471", exp: "2028-03", qty: 25, min: 10 },
  { item: "Pipette tips, 200µL racks", vendor: "Digi-Key", loc: "Lab 2 / Bench A", lot: "—", exp: "—", qty: 18, min: 10 },
  { item: "Sterile tubing clamps", vendor: "Uline", loc: "Quarantine / Bin Q2", lot: "—", exp: "—", qty: 2000, min: 500 },
  { item: "18650 Li-ion cells", vendor: "Digi-Key", loc: "Battery cabinet", lot: "BT-2290", exp: "2027-08", qty: 64, min: 50 },
  { item: "Safety glasses", vendor: "Uline", loc: "Lab 2 / Bench B", lot: "—", exp: "—", qty: 40, min: 20 },
  INVENTORY_PREPREG_ROW,
];
export const INVENTORY_STATUS = ["in", "exp", "low", "exp", "in", "in", "low", "in", "in", "in", "in", "in", "in"] as const;
export const INVENTORY_SEARCH_QUERY = "carbon";
export const INVENTORY_SEARCH_ROWS = INVENTORY_ROWS.filter((row) => row.item.toLowerCase().includes(INVENTORY_SEARCH_QUERY));
export const INVENTORY_NEXT_YEAR_ROWS = INVENTORY_ROWS.filter((row, index) => index === 6 || index === 10 || row === INVENTORY_PREPREG_ROW);

/** Group the unchanged sample rows by their actual put-away locations. */
export const INVENTORY_LOCATIONS = Array.from(new Set(INVENTORY_ROWS.map((row) => row.loc))).map((name) => ({
  name,
  rows: INVENTORY_ROWS.filter((row) => row.loc === name),
}));
export const INVENTORY_AREA_COUNT = new Set(INVENTORY_ROWS.map((row) => row.loc.split(" / ")[0])).size;

export const INVENTORY_LOCATION_TREE = INVENTORY_LOCATIONS.flatMap(({ name }) => {
  const parts = name.split(" / ");
  return parts.map((part, depth) => {
    const path = parts.slice(0, depth + 1).join(" / ");
    return { name: part, depth, path, count: INVENTORY_ROWS.filter((row) => row.loc === path || row.loc.startsWith(`${path} / `)).length };
  });
}).filter((entry, index, entries) => entries.findIndex((other) => other.path === entry.path) === index);
