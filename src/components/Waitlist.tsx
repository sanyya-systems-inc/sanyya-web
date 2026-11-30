import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Button, Modal, Stack, Text, TextInput, Title, type ButtonProps } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconCheck } from "@tabler/icons-react";
import { z } from "zod";

const LOOPS_URL = "https://app.loops.so/api/newsletter-form/cml42iqn59zzx0i1zmn0qdhzg";
const emailSchema = z.string().trim().email().max(255);
const ATTRIBUTION_KEY = "sanyya_attribution";
const UTM_FIELDS = [
  ["utm_source", "utmSource"],
  ["utm_medium", "utmMedium"],
  ["utm_campaign", "utmCampaign"],
  ["utm_content", "utmContent"],
  ["utm_term", "utmTerm"],
] as const;
const ATTRIBUTION_FIELDS = [...UTM_FIELDS.map(([, field]) => field), "landingPage"] as const;

type WaitlistButtonLocation = "header" | "hero" | "section" | "closing" | "mobile_menu";
type SignUpErrorType = "invalid_email" | "rate_limited" | "network" | "server";
type Attribution = Record<string, string>;

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: "sign_up" | "waitlist_open" | "sign_up_error" | "demo_step_view" | "demo_complete",
      parameters: Record<string, string>,
    ) => void;
  }
}

function captureAttribution() {
  try {
    if (window.sessionStorage.getItem(ATTRIBUTION_KEY) !== null) return;
    const params = new URLSearchParams(window.location.search);
    const attribution: Attribution = {};
    for (const [param, field] of UTM_FIELDS) {
      const value = params.get(param);
      if (value !== null) attribution[field] = value;
    }
    if (Object.keys(attribution).length === 0) return;
    attribution["landingPage"] = window.location.pathname;
    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(attribution));
  } catch {
    // Analytics must not block the waitlist when session storage is unavailable.
  }
}

function readAttribution(): Attribution {
  try {
    const stored = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (!stored) return {};
    const parsed: unknown = JSON.parse(stored);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const values = parsed as Record<string, unknown>;
    const attribution: Attribution = {};
    for (const field of ATTRIBUTION_FIELDS) {
      const value = values[field];
      if (typeof value === "string") attribution[field] = value;
    }
    return attribution;
  } catch {
    return {};
  }
}

const Ctx = createContext<(buttonLocation: WaitlistButtonLocation) => void>(() => {});
export const useOpenWaitlist = () => useContext(Ctx);

export function WaitlistProvider({ children }: { children: ReactNode }) {
  const [opened, { open, close }] = useDisclosure(false);
  useEffect(captureAttribution, []);
  const openWaitlist = (buttonLocation: WaitlistButtonLocation) => {
    window.gtag?.("event", "waitlist_open", { button_location: buttonLocation, page_path: window.location.pathname });
    open();
  };
  return (
    <Ctx.Provider value={openWaitlist}>
      {children}
      <Modal opened={opened} onClose={close} centered size={440} radius={12} zIndex={1200}
        overlayProps={{ backgroundOpacity: 0.6, blur: 4 }}
        styles={{
          content: { background: "#14141B", border: "1px solid #2A2935" },
          header: { background: "#14141B" },
        }}>
        <WaitlistForm />
      </Modal>
    </Ctx.Provider>
  );
}

function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  if (state === "done") {
    return (
      <Stack align="center" gap={16} py={24} ta="center">
        <IconCheck size={40} stroke={1.5} color="#ECE6DA" aria-hidden="true" />
        <Text fz={15} c="#F4F3F7">You're on the list. We'll be in touch soon.</Text>
      </Stack>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      setError("Enter a valid work email.");
      window.gtag?.("event", "sign_up_error", { error_type: "invalid_email" });
      return;
    }
    setError(null);
    setState("sending");
    try {
      const attribution = readAttribution();
      const body = new URLSearchParams({ email: parsed.data, userGroup: "website", source: window.location.pathname, ...attribution });
      let res: Response;
      try {
        res = await fetch(LOOPS_URL, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
      } catch {
        throw new Error("network");
      }
      if (res.status === 429) throw new Error("rate");
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || json.success === false) throw new Error("fail");
      window.gtag?.("event", "sign_up", { method: "waitlist", page_path: window.location.pathname, ...attribution });
      setState("done");
    } catch (err) {
      const errorType: SignUpErrorType = err instanceof Error && err.message === "rate"
        ? "rate_limited"
        : err instanceof Error && err.message === "network" ? "network" : "server";
      window.gtag?.("event", "sign_up_error", { error_type: errorType });
      setError(errorType === "rate_limited" ? "Too many tries. Wait a moment and try again." : "Something went wrong. Try again in a minute.");
      setState("idle");
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <Stack gap={16} pb={8}>
        <Title order={2} fz={24} ff="'Space Grotesk', Inter, sans-serif">Start receiving with Sanyya</Title>
        <Text fz={15} c="#A9A6B8">Leave your work email and we'll get you set up.</Text>
        <TextInput type="email" required aria-label="Work email" placeholder="you@company.com" value={email}
          onChange={(e) => setEmail(e.currentTarget.value)} error={error} data-autofocus
          styles={{ input: { background: "#0E0E13", borderColor: "#2A2935", color: "#F4F3F7", height: 44 } }} />
        <Button type="submit" fullWidth size="md" loading={state === "sending"}>Join the waitlist</Button>
      </Stack>
    </form>
  );
}

export function StartButton({ buttonLocation = "section", ...props }: ButtonProps & { className?: string; buttonLocation?: WaitlistButtonLocation }) {
  const open = useOpenWaitlist();
  return <Button {...props} onClick={() => open(buttonLocation)}>Start receiving</Button>;
}
