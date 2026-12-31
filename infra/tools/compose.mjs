// Keep existing installations on the project declared in the Compose file.
// An inherited COMPOSE_PROJECT_NAME must not redirect commands to other volumes.
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const file = "infra/docker-compose.yml";
const project = /^name: +([a-z0-9][a-z0-9_-]*) *\r?$/m.exec(readFileSync(file, "utf8"))?.[1];
if (!project) throw new Error("Nome do projeto ausente no arquivo do Compose.");
const args = ["compose", "-p", project, "-f", file, "--env-file", "infra/.env"];
const child = spawnSync("docker", [...args, ...process.argv.slice(2)], { stdio: "inherit" });
if (child.error) throw child.error;
process.exitCode = child.status ?? 1;
