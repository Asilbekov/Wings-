import { MCPServer } from "@modelcontextprotocol/sdk";
import fs from "node:fs";
import path from "node:path";
import { exec as execCb } from "node:child_process";
import { promisify } from "node:util";

const exec = promisify(execCb);

function guardPath(targetPath: string, allowedRoots: string[]) {
	const normalized = path.resolve(targetPath);
	for (const root of allowedRoots) {
		const rootPath = path.resolve(root);
		if (normalized.startsWith(rootPath)) return;
	}
	throw new Error("Path not allowed by guardrails");
}

async function safeExec(cmd: string) {
	return exec(cmd, { env: process.env });
}

const server = new MCPServer({ name: "tab8-mcp", version: "1.0.0" });

server.addTool({
	name: "fs_write",
	description: "Write file to allowed dirs",
	parameters: { path: { type: "string" }, content: { type: "string" } },
	handler: async ({ path: p, content }: { path: string; content: string }) => {
		guardPath(p, ["app/", "prisma/", "docs/", "tests/", "components/", "lib/"]);
		await fs.promises.mkdir(path.dirname(p), { recursive: true });
		await fs.promises.writeFile(p, content, "utf8");
		return { ok: true } as const;
	}
});

server.addTool({
	name: "prisma_migrate",
	description: "Run prisma migrate with dry-run",
	parameters: { name: { type: "string" } },
	handler: async ({ name }: { name: string }) => {
		await safeExec(`pnpm prisma migrate dev --name ${name} --create-only`);
		return { ok: true } as const;
	}
});

export default server;