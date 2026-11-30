// Shared by configure.mjs and configure-ci.mjs so both generate identical wrangler.jsonc files.

// Parse "domain=bucket,domain2=bucket2" into [{ domain, bucket }].
export function parseSites(value) {
  const sites = String(value || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((entry) => {
      const [domain, bucket, ...rest] = entry.split("=").map((p) => p.trim());
      if (!domain || !bucket || rest.length) {
        throw new Error(`Invalid site "${entry}". Use domain=bucket, e.g. photos.example.com=my-bucket`);
      }
      return { domain: domain.toLowerCase().replace(/^www\./, ""), bucket };
    });

  if (!sites.length) throw new Error("At least one domain=bucket pair is required.");

  const seen = new Set();
  for (const { domain } of sites) {
    if (seen.has(domain)) throw new Error(`Domain listed more than once: ${domain}`);
    seen.add(domain);
  }
  return sites;
}

// One R2 binding per unique bucket; DOMAIN_BUCKETS maps each domain to its binding name.
export function buildConfig(sites) {
  const bindingByBucket = new Map();
  const bucketByBinding = new Map();
  for (const { bucket } of sites) {
    if (bindingByBucket.has(bucket)) continue;
    const binding = "BUCKET_" + bucket.toUpperCase().replace(/[^A-Z0-9]+/g, "_");
    if (bucketByBinding.has(binding)) {
      throw new Error(`Buckets "${bucketByBinding.get(binding)}" and "${bucket}" produce the same binding name ${binding}.`);
    }
    bindingByBucket.set(bucket, binding);
    bucketByBinding.set(binding, bucket);
  }

  const domainBuckets = Object.fromEntries(
    sites.map(({ domain, bucket }) => [domain, bindingByBucket.get(bucket)])
  );

  return {
    $schema: "./node_modules/wrangler/config-schema.json",
    name: "gallery-protect",
    main: "./src/index.js",
    compatibility_date: "2026-10-08",
    secrets: { required: ["AUTH_SECRET"] },
    vars: { DOMAIN_BUCKETS: JSON.stringify(domainBuckets) },
    r2_buckets: [...bindingByBucket].map(([bucket_name, binding]) => ({ binding, bucket_name })),
    routes: sites.map(({ domain }) => ({ pattern: domain, custom_domain: true }))
  };
}
