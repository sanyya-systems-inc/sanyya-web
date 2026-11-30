import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Container, Text, Title } from "@mantine/core";
import rawClasses from "./LegalDocument.module.css";

const classes = rawClasses as Record<"page" | "back" | "title" | "effective" | "body", string>;

type LegalDocumentProps = {
  title: string;
  effectiveDate: string;
  children: ReactNode;
};

export function LegalDocument({ title, effectiveDate, children }: LegalDocumentProps) {
  return (
    <Container size={720} px={24} py={{ base: 56, md: 80 }} className={classes.page}>
      <Link to="/" className={classes.back}>Back to Sanyya</Link>
      <Title order={1} mt={32} className={classes.title}>{title}</Title>
      <Text className={classes.effective}>Sanyya Systems, Inc. · Effective {effectiveDate}</Text>
      <div className={classes.body}>{children}</div>
    </Container>
  );
}
