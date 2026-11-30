import { describe, expect, it } from "vitest";
import { INVENTORY_AREA_COUNT, INVENTORY_LOCATIONS, INVENTORY_LOCATION_TREE, INVENTORY_ROWS, INVENTORY_STATUS, INVENTORY_SEARCH_ROWS, INVENTORY_NEXT_YEAR_ROWS } from "@/components/inventory/inventory-data";

describe("sample item replacements", () => {
  it.each([
    [0, "Luer lock connectors, female", "Warehouse A / Rack 3 / Bin 12"],
    [1, "Loctite 4011 medical adhesive, 20g", "Flammables cabinet 1"],
    [2, "AZ 1512 photoresist, 500mL", "Cleanroom / Shelf 4"],
    [3, "Fetal bovine serum, 500mL", "Freezer B / Shelf 2"],
    [4, "Harmonic drive gearbox, 50:1", "Robotics bay / Drawer 2"],
    [5, "150mm silicon wafers", "Wafer storage / Shelf 1"],
    [8, "Pipette tips, 200µL racks", "Lab 2 / Bench A"],
  ] as const)("keeps row %i assigned to its replacement item and location", (index, item, loc) => {
    expect(INVENTORY_ROWS[index]).toMatchObject({ item, loc });
  });

  it("puts nitrile gloves in Clean room, tubing clamps in Quarantine and safety glasses in Lab 2 / Bench B", () => {
    expect(INVENTORY_ROWS[7]?.loc).toBe("Clean room / Shelf 1");
    expect(INVENTORY_ROWS[9]?.loc).toBe("Quarantine / Bin Q2");
    expect(INVENTORY_ROWS[11]?.loc).toBe("Lab 2 / Bench B");
  });

  it("keeps every quantity, minimum, lot, expiry, and status unchanged", () => {
    expect(INVENTORY_ROWS.slice(0, 12).map((row, index) => [row.qty, row.min, row.lot, row.exp, INVENTORY_STATUS[index]])).toEqual([
      [1840, 500, "—", "—", "in"],
      [6, 4, "LT-23118", "2026-12-09", "exp"],
      [9, 10, "SW-0912", "2028-05", "low"],
      [12, 6, "DP-4471", "2026-12-20", "exp"],
      [4, 2, "—", "—", "in"],
      [300, 200, "—", "—", "in"],
      [3, 4, "IP-7720", "2027-03", "low"],
      [25, 10, "NG-4471", "2028-03", "in"],
      [18, 10, "—", "—", "in"],
      [2000, 500, "—", "—", "in"],
      [64, 50, "BT-2290", "2027-08", "in"],
      [40, 20, "—", "—", "in"],
    ]);
  });

  it("retains the alcohol and battery examples", () => {
    expect(INVENTORY_ROWS[6]?.item).toBe("Isopropyl alcohol 99%, 1gal");
    expect(INVENTORY_ROWS[10]?.item).toBe("18650 Li-ion cells");
  });

  it("counts all thirteen items across twelve locations in ten areas", () => {
    expect(INVENTORY_AREA_COUNT).toBe(10);
    expect(INVENTORY_LOCATIONS.map((location) => [location.name, location.rows.length])).toEqual([
      ["Warehouse A / Rack 3 / Bin 12", 1],
      ["Flammables cabinet 1", 2],
      ["Cleanroom / Shelf 4", 1],
      ["Freezer B / Shelf 2", 1],
      ["Robotics bay / Drawer 2", 1],
      ["Wafer storage / Shelf 1", 1],
      ["Clean room / Shelf 1", 1],
      ["Lab 2 / Bench A", 1],
      ["Quarantine / Bin Q2", 1],
      ["Battery cabinet", 1],
      ["Lab 2 / Bench B", 1],
      ["Freezer B / Shelf 3", 1],
    ]);
    expect(INVENTORY_LOCATIONS.reduce((count, location) => count + location.rows.length, 0)).toBe(13);
    expect(INVENTORY_LOCATION_TREE.find((entry) => entry.path === "Freezer B")?.count).toBe(2);
    expect(INVENTORY_LOCATION_TREE.find((entry) => entry.path === "Freezer B / Shelf 3")?.count).toBe(1);
  });

  it("moves only the serum out of the flammables cabinet", () => {
    expect(INVENTORY_LOCATIONS.find((location) => location.name === "Flammables cabinet 1")?.rows.map((row) => row.item)).toEqual([
      "Loctite 4011 medical adhesive, 20g", "Isopropyl alcohol 99%, 1gal",
    ]);
    expect(INVENTORY_LOCATIONS.find((location) => location.name === "Freezer B / Shelf 2")?.rows.map((row) => row.item)).toEqual([
      "Fetal bovine serum, 500mL",
    ]);
  });
});

describe("carbon fiber prepreg sample", () => {
  const item = "Carbon fiber prepreg, 1m roll";

  it("adds the exact quantity, lot, expiry and location to All stock", () => {
    expect(INVENTORY_ROWS.find((row) => row.item === item)).toMatchObject({ qty: 8, lot: "CF-0412", exp: "2027-02-15", loc: "Freezer B / Shelf 3" });
  });

  it("keeps prepreg In stock even when shown in the Expiring view", () => {
    const index = INVENTORY_ROWS.findIndex((row) => row.item === item);
    expect(index).toBeGreaterThanOrEqual(0);
    expect(INVENTORY_STATUS[index]).toBe("in");
  });

  it("shows prepreg in Search", () => {
    expect(INVENTORY_SEARCH_ROWS.map((row) => row.item)).toContain(item);
  });

  it("shows prepreg under Next 12 months without removing existing examples", () => {
    expect(INVENTORY_NEXT_YEAR_ROWS.map((row) => row.item)).toEqual(["Isopropyl alcohol 99%, 1gal", "18650 Li-ion cells", item]);
  });
});