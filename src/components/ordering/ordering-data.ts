export const approvalChange = { threshold: 25_000, before: 2, after: 3 } as const;
export const approvalThreshold = `$${approvalChange.threshold.toLocaleString("en-US")}`;

export const orderingCaptions = [
  { title: "Ask for it once.", body: "Vendor, items, project and need-by date on one page, with the PO previewing as you type. Start from a quote or repeat a past order." },
  { title: "The right approvers, every time.", body: "Rules by amount, department or project. Each step records who approved, when, and on which version." },
  { title: "Approved becomes ordered.", body: "Approved requests become numbered POs with lines, terms and totals carried over. Every revision is kept, with who asked, who approved and what changed." },
  { title: "One agreement, drawn down all year.", body: "Keep a long-running agreement as one standing PO. Every invoice draws down the balance, so you always know what's left." },
] as const;

export const standingInvoices: [string, string, string, string][] = [["INV-8841", "Nov 18", "OPEN", "$48,200"], ["INV-8790", "Oct 21", "PAID", "$61,900"], ["INV-8712", "Sep 19", "PAID", "$55,300"]];

export const orderingLog: [string, string, string, string, string, string][] = [
  ["Today 09:41", "Katie Bell", `Added a third approver over ${approvalThreshold}`, "Two approvers", "Three approvers", "Approvals"],
  ["Today 08:26", "Oliver Wood", "Raised the auto-approve limit for lab consumables", "$250", "$750", "Approvals"],
  ["Yesterday 17:03", "Lee Jordan", "Added a vendor", "Not listed", "McMaster-Carr, approved", "Vendors"],
  ["Yesterday 14:38", "Katie Bell", "Changed PO payment terms", "Net 30", "Net 45", "PO terms"],
  ["Nov 20 11:20", "Oliver Wood", "Set a budget on LINE-2", "No budget", "$250,000", "Projects"],
  ["Nov 19 16:02", "Cho Chang", "Converted PO-0042 to a standing PO", "One-time", "Standing", "Purchase orders"],
  ["Nov 18 10:47", "Katie Bell", "Approved revision 2 of PO-2291", "Qty 150", "200", "Purchase orders"],
];