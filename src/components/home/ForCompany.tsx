import { ContactButton } from "@/components/ContactButton";
import { IconArrowsExchange, IconDeviceDesktop, IconMessageChatbot, IconPlugConnected, IconShieldCheck, IconUsers } from "@tabler/icons-react";
import { Section, SectionContent, SectionHeader } from "@/components/Section";
import raw from "./ForCompany.module.css";

const c = raw as Record<string, string>;

const ITEMS = [
  { Icon: IconDeviceDesktop, t: "Web app", d: "for managing receiving and inventory from your desk" },
  { Icon: IconArrowsExchange, t: "ERP and card matching", d: "that connects to the ERP you already use, pulls in POs and invoices, and runs the three-way match, or matches receipts to card transactions" },
  { Icon: IconMessageChatbot, t: "Slack agent", d: "to ask what arrived, where it is and what's running low" },
  { Icon: IconPlugConnected, t: "MCP connector", d: "so your AI tools can read your receiving and inventory data" },
  { Icon: IconUsers, t: "Teammates", d: "across every dock, lab and site" },
  { Icon: IconShieldCheck, t: "Admin and compliance", d: "controls, roles and a full audit trail" },
];

export function ForCompany() {
  return (
    <Section id="company">
      <SectionHeader
        title="Starts with one phone. Grows with your company."
        body="Bring the whole company in when you're ready:"
        bodyMaxWidth={640}
      />
      <SectionContent>
        <ul className={c["list"] ?? ""}>
          {ITEMS.map(({ Icon, t, d }) => (
            <li key={t} className={c["item"] ?? ""}>
              <Icon size={20} stroke={1.5} className={c["icon"] ?? ""} aria-hidden="true" />
              <div>
                <h3 className={c["t"] ?? ""} style={{ margin: 0 }}>{t}</h3>
                <div className={c["d"] ?? ""}>{d}</div>
              </div>
            </li>
          ))}
        </ul>
        <ContactButton mt={{ base: 20, sm: 48 }} />
      </SectionContent>
    </Section>
  );
}
