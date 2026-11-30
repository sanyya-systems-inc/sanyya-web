import { PageHero } from "@/components/PageHero";
import { ReceivingDemo } from "./ReceivingDemo";

export function ReceivingHero() {
  return (
    <PageHero title="Every delivery, checked in properly." label="How receiving works" mobileLayout="left">
      <ReceivingDemo size="stage" mode="scroll" />
    </PageHero>
  );
}
