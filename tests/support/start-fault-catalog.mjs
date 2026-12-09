import { spawn } from "node:child_process";
import { once } from "node:events";
import { cp, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const sandbox = await mkdtemp(join(tmpdir(), "nanimaut-catalog-"));
const next = join(root, "node_modules/next/dist/bin/next");

async function runNext(...args) {
  const child = spawn(process.execPath, [next, ...args], {
    cwd: sandbox,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    stdio: "inherit",
  });
  let stopping = false;
  const stop = () => {
    stopping = true;
    child.kill("SIGTERM");
  };
  process.once("SIGTERM", stop);
  process.once("SIGINT", stop);
  try {
    const [code, signal] = await once(child, "exit");
    if (!stopping && code !== 0 && code !== 143 && signal !== "SIGTERM") {
      throw new Error(`Next ${args[0]} exited with ${code ?? signal}`);
    }
  } finally {
    process.off("SIGTERM", stop);
    process.off("SIGINT", stop);
  }
}

try {
  for (const name of ["app", "lib", "next.config.ts", "tsconfig.json", "package.json"]) {
    await cp(join(root, name), join(sandbox, name), { recursive: true });
  }
  await symlink(join(root, "node_modules"), join(sandbox, "node_modules"), "dir");

  const component = join(sandbox, "app/components/vacancy-search.tsx");
  const source = await readFile(component, "utf8");
  const search = "const results = searchVacancies(filters);";
  if (!source.includes(search)) {
    throw new Error("Cannot locate the catalog adapter call for browser fault injection");
  }

  await writeFile(component, [
    'import { cookies } from "next/headers";',
    'import { listVacancyFixtures } from "../../lib/vacancy-fixtures";',
    source.replace(search, `
  const fault = (await cookies()).get("playwright-catalog-fault")?.value;
  if (fault === "delay") await new Promise((resolve) => setTimeout(resolve, 3000));
  if (fault === "render") throw new Error("Injected catalog render failure");

  const results = searchVacancies(filters, () => {
    if (fault === "unavailable") throw new Error("Injected fixture read failure");
    return listVacancyFixtures();
  });`),
  ].join("\n"));

  // Webpack can resolve dependencies through the symlink outside this temporary project.
  await runNext("build", "--webpack");
  await runNext("start", "--hostname", "127.0.0.1", "--port", "3101");
} finally {
  await rm(sandbox, { recursive: true, force: true });
}
