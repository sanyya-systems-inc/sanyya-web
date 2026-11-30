import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import "@mantine/core/styles.css";
import { Box, Button, ColorSchemeScript, Container, MantineProvider, Stack, Text, Title } from "@mantine/core";
import { theme } from "../theme";
import { Header, Footer } from "../components/Shell";
import { WaitlistProvider } from "../components/Waitlist";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <>
      <meta name="robots" content="noindex" />
      <Box component="section" py={{ base: 96, md: 128 }} style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
        <Container size={1200} px={24} w="100%">
          <Stack gap={20} maw={680}>
            <Title order={1} style={{ fontSize: "clamp(40px, 6vw, 64px)", lineHeight: 1.1 }}>
              This page didn&apos;t arrive.
            </Title>
            <Text size="lg" c="dark.1" m={0}>
              The link may be old or mistyped.
            </Text>
            <Button component={Link} to="/" color="paper" size="md" w="fit-content" mt={12}>
              Back to home
            </Button>
          </Stack>
        </Container>
      </Box>
    </>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Defaults for pages without their own head() (e.g. 404); content routes override these.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sanyya: the receiving layer for physical spend" },
      { name: "description", content: "Receive everything that arrives at your company in one place, wherever you bought it. Snap the packing slip, flag problems at the door, and get inventory you can trust." },
      { property: "og:title", content: "Sanyya: the receiving layer for physical spend" },
      { name: "twitter:title", content: "Sanyya: the receiving layer for physical spend" },
      { property: "og:image", content: "https://www.sanyya.ai/og/home.png" },
      { name: "twitter:image", content: "https://www.sanyya.ai/og/home.png" },
      { name: "theme-color", content: "#14141B" },
      { property: "og:description", content: "Receive through Sanyya, wherever you buy." },
      { property: "og:site_name", content: "Sanyya" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon-48.png", type: "image/png", sizes: "48x48" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600&display=swap" },
    ],
    scripts: [
      { async: true, src: "https://www.googletagmanager.com/gtag/js?id=G-DL2MG6EQHT" },
      {
        children:
          "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-DL2MG6EQHT');",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-mantine-color-scheme="dark">
      <head>
        <ColorSchemeScript forceColorScheme="dark" />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <MantineProvider theme={theme} forceColorScheme="dark">
        <WaitlistProvider>
          <Header />
          <main style={{ minHeight: "60vh" }}>
            <Outlet />
          </main>
          <Footer />
        </WaitlistProvider>
      </MantineProvider>
    </QueryClientProvider>
  );
}
