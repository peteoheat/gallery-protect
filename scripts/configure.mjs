import fs from "node:fs";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { buildConfig, parseSites } from "./build-config.mjs";

const rl = readline.createInterface({ input, output });

try {
  console.log("\nGallery Protect Wrangler configuration\n");
  console.log("This creates wrangler.jsonc from your domain -> R2 bucket mapping.\n");

  const answer = (
    await rl.question("Sites as domain=bucket, comma-separated (e.g. photos.example.com=my-bucket,other.example.com=other-bucket): ")
  ).trim();

  const config = buildConfig(parseSites(answer));

  fs.writeFileSync(
    "wrangler.jsonc",
    JSON.stringify(config, null, 2) + "\n",
    "utf8"
  );

  console.log("\nCreated wrangler.jsonc");
  console.log("This file is intentionally gitignored because it contains your deployment-specific configuration.");
  console.log("Next: npm run deploy:dry-run, then npx wrangler secret put AUTH_SECRET, then npm run deploy.\n");
} finally {
  rl.close();
}
