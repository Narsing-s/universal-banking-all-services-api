const ALLOWED_METHODS = new Set(["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"]);

module.exports = async function handler(req, res) {
  if (!ALLOWED_METHODS.has(req.method)) {
    res.setHeader("Allow", [...ALLOWED_METHODS].join(", "));
    return res.status(405).json({ error: "Method not allowed" });
  }

  const configuredOrigin = process.env.MULESOFT_API_URL || "https://universal-banking-all-services-sapi-ltsmo3.5sc6y6-2.usa-e2.cloudhub.io";
  if (!configuredOrigin) {
    return res.status(503).json({
      error: "MuleSoft backend is not configured",
      help: "Set MULESOFT_API_URL in Vercel Project Settings > Environment Variables, then redeploy."
    });
  }

  let origin;
  try {
    origin = new URL(configuredOrigin);
    if (origin.protocol !== "https:" || origin.username || origin.password || !["", "/"].includes(origin.pathname)) throw new Error("HTTPS origin required");
    const requestedOrigin = req.headers["x-mulesoft-api-url"];
    if (requestedOrigin) {
      const candidate = new URL(requestedOrigin);
      if (candidate.protocol !== "https:" || candidate.username || candidate.password || !["", "/", "/api", "/api/"].includes(candidate.pathname) || candidate.origin !== origin.origin) {
        return res.status(400).json({ error: "The pasted MuleSoft URL does not match the MULESOFT_API_URL configured in Vercel.", help: "Use the same MuleSoft host configured in Vercel, or update that environment variable and redeploy." });
      }
    }
  } catch {
    return res.status(500).json({ error: "MULESOFT_API_URL must be a valid HTTPS base URL." });
  }

  try {
    const incoming = new URL(req.url, "https://vercel.invalid");

    // MuleSoft's HTTP Listener is configured for /api/*, so preserve the
    // /api prefix when forwarding /api/health and all banking operations.
    const upstreamUrl = new URL(incoming.pathname + incoming.search, origin);

    const headers = {};
    for (const name of ["accept", "content-type", "authorization", "x-api-key", "x-correlation-id", "idempotency-key"]) {
      const value = req.headers[name];
      if (value) headers[name] = value;
    }

    let body;
    if (!["GET", "HEAD"].includes(req.method) && req.body !== undefined) {
      body = Buffer.isBuffer(req.body) || typeof req.body === "string"
        ? req.body
        : JSON.stringify(req.body);
    }

    const upstream = await fetch(upstreamUrl, {
      method: req.method,
      headers,
      body,
      redirect: "manual"
    });

    const responseBody = Buffer.from(await upstream.arrayBuffer());
    res.statusCode = upstream.status;
    res.setHeader("content-type", upstream.headers.get("content-type") || "application/json");
    res.setHeader("cache-control", "no-store");
    return res.end(responseBody);
  } catch (error) {
    console.error("MuleSoft proxy failed:", error);
    return res.status(502).json({
      error: "Unable to reach the MuleSoft backend",
      detail: error.message
    });
  }
};
