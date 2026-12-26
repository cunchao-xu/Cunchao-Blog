import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { delimiter, dirname, resolve } from "node:path";

const [tool, ...args] = process.argv.slice(2);
if (tool === "check-pnpm") {
	if (!process.env.npm_config_user_agent?.startsWith("pnpm/")) {
		console.error("请使用 pnpm install --frozen-lockfile 安装依赖。");
		process.exit(1);
	}
	process.exit(0);
}

// Volta 全局安装的 pnpm 可能把其安装时的 Node 放在 PATH 首位。
// 重新查询仓库固定的版本。没有 Volta 的 CI 直接使用环境提供的 Node。
const volta = spawnSync("volta", ["which", "node"], { encoding: "utf8" });
if (volta.error?.code !== "ENOENT" && volta.status !== 0) {
	throw volta.error ?? new Error(volta.stderr);
}
const node = volta.stdout?.trim() || process.execPath;
const env = {
	...process.env,
	PATH: dirname(node) + delimiter + process.env.PATH,
};
const packages = {
	astro: "astro",
	tsx: "tsx",
	tsc: "typescript",
	biome: "@biomejs/biome",
	playwright: "@playwright/test",
};

function run(name, ...options) {
	if (name !== "node") {
		const dir = resolve("node_modules", packages[name]);
		const { bin } = JSON.parse(
			readFileSync(resolve(dir, "package.json"), "utf8"),
		);
		options.unshift(resolve(dir, typeof bin === "string" ? bin : bin[name]));
	}
	const result = spawnSync(node, options, { env, stdio: "inherit" });
	if (result.error) throw result.error;
	if (result.status !== 0) process.exit(result.status ?? 1);
}

if (tool === "build") {
	run("tsx", "scripts/generate-github-card-data.ts");
	run("tsx", "scripts/generate-lqips.ts");
	run("tsx", "scripts/generate-vndb-covers.ts");
	run("astro", "build", "--force", ...args);
	run("tsx", "scripts/prune-pio-assets.ts");
	run("tsx", "scripts/subset-fonts.ts");
	run("tsx", "scripts/minify-inline-scripts.ts");
	run("tsx", "scripts/run-pagefind.ts");
} else {
	run(tool, ...args);
}
