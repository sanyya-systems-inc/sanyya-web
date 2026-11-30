## Component rules
- AppWindow's stage variant gives every view one fixed clamped body height (no height animation) and pins the window first at its own sticky inset, with tabs and caption below (scroll and jump math read the same inset); views pick their lit rail icon via AppView.railOn.
- Ordering approval examples share their numeric threshold and approver counts in ordering-data, so approval cards and change history cannot drift.
- Ordering mounts separate mobile views below 768px via OrderingResponsive; captions, invoices, logs and document sheets stay shared so desktop remains unchanged and mobile never shrinks pinned windows.
