const base = process.env.SECURITY_CHECK_URL || "http://127.0.0.1:3008";

const checks = [
  {
    name: "Admin API POST blocked without session",
    run: () =>
      fetch(`${base}/api/admin/plugins`, {
        method: "POST",
        body: new FormData()
      }).then((res) => res.status === 403)
  },
  {
    name: "Admin API DELETE blocked without session",
    run: () =>
      fetch(`${base}/api/admin/plugins`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: "nexojobs" })
      }).then((res) => res.status === 403)
  },
  {
    name: "Premium download blocked without session",
    run: () => fetch(`${base}/api/download/nexojobs`).then((res) => res.status === 400 || res.status === 403)
  },
  {
    name: "Auth me does not leak password",
    run: () => fetch(`${base}/api/auth/me`).then(async (res) => !JSON.stringify(await res.json()).includes("password"))
  },
  {
    name: "Robots available",
    run: () => fetch(`${base}/robots.txt`).then((res) => res.status === 200)
  },
  {
    name: "Sitemap available",
    run: () => fetch(`${base}/sitemap.xml`).then((res) => res.status === 200)
  }
];

let failed = 0;

for (const check of checks) {
  try {
    const ok = await check.run();
    console.log(`${ok ? "PASS" : "FAIL"} ${check.name}`);
    if (!ok) failed += 1;
  } catch (error) {
    failed += 1;
    console.log(`FAIL ${check.name}: ${error.message}`);
  }
}

if (failed > 0) {
  process.exit(1);
}
