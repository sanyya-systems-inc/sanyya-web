import { IconSearch } from "@tabler/icons-react";
import raw from "./InventoryPhoneScreen.module.css";

export type PhoneStockRow = { item: string; detail: string; qty: number; status: "in" | "exp" | "low" };
export type PhoneStockGroup = { title?: string; rows: PhoneStockRow[] };

export function InventoryPhoneScreen({ title, groups, query, notes = [] }: {
  title: string; groups: PhoneStockGroup[]; query?: string; notes?: string[];
}) {
  return (
    <div className={raw["screen"]}>
      <h3 className={raw["title"]}>{title}</h3>
      {query && <div className={raw["search"]}><IconSearch size={12} stroke={1.5} aria-hidden="true" />{query}</div>}
      <div className={raw["content"]}>
        {groups.map((group, i) => (
          <div key={group.title ?? i} className={raw["group"]}>
            {group.title && <div className={raw["groupTitle"]}>{group.title}</div>}
            <ul className={raw["list"]}>
              {group.rows.map((row) => (
                <li key={row.item} className={raw["row"]}>
                  <div className={raw["copy"]}><span className={raw["name"]}>{row.item}</span><span className={raw["detail"]}>{row.detail}</span></div>
                  <div className={raw["stock"]}>
                    <span className={`${raw["status"]} ${row.status !== "in" ? raw["flag"] : ""}`}>{row.status === "in" ? "IN STOCK" : row.status === "exp" ? "EXPIRING" : "LOW"}</span>
                    <span className={raw["quantity"]}>{row.qty.toLocaleString("en-US")}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {notes.map((note) => <p key={note} className={raw["note"]}>{note}</p>)}
      </div>
    </div>
  );
}