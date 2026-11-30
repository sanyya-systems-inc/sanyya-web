// Renders every page once with the built Node server and saves the HTML next to the
// client assets, so the site can be served as plain static files (Render Static Site).
import { spawn } from "node:child_process";
import { access, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const PAGES = ["/", "/receiving", "/inventory", "/ordering", "/about", "/legal/terms", "/legal/privacy"];
const OUT = ".output/public";
const PORT = 4300 + Math.floor(Math.random() * 500);
const base = `http://127.0.0.1:${PORT}`;

const server = spawn(process.execPath, [".output/server/index.mjs"], {
  env: { ...process.env, PORT: String(PORT), HOST: "127.0.0.1", NODE_ENV: "production" },
  stdio: ["ignore", "inherit", "inherit"],
});

async function waitForServer() {
  for (let i = 0; i < 100; i++) {
    try {
      await fetch(base + "/robots.txt");
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  throw new Error("server did not start");
}

async function save(path, file, expectStatus) {
  const res = await fetch(base + path, { redirect: "manual" });
  if (res.status !== expectStatus) throw new Error(`${path}: expected ${expectStatus}, got ${res.status}`);
  const html = await res.text();
  if (html.includes("data-tsd-source")) throw new Error(`${path}: dev-only attributes in output`);
  // Every local file the page points at must be in the build; images hosted by the
  // editor's preview (for example /__l5e/...) do not exist once the site is served elsewhere.
  for (const [, ref] of html.matchAll(/(?:src|href)="(\/[^"?#]*)/g)) {
    if (ref === "/" || PAGES.includes(ref)) continue;
    try {
      await access(join(OUT, ref));
    } catch {
      throw new Error(`${path}: references ${ref}, which is not in ${OUT}`);
    }
  }
  const target = join(OUT, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
  console.log(`prerendered ${path} -> ${target}`);
}

try {
  await waitForServer();
  for (const page of PAGES) {
    await save(page, page === "/" ? "index.html" : `${page.slice(1)}/index.html`, 200);
  }
  await save("/__not-found__", "404.html", 404);
} finally {
  server.kill();
}
