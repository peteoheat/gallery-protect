import fs from "node:fs";
import { buildConfig, parseSites } from "./build-config.mjs";

const sitesValue = process.env.SITES;
if (!sitesValue) {
  throw new Error("GALLERY_SITES repository variable is required (e.g. photos.example.com=my-bucket,other.example.com=other-bucket)");
}

const config = buildConfig(parseSites(sitesValue));
fs.writeFileSync("wrangler.jsonc", JSON.stringify(config, null, 2) + "\n");
