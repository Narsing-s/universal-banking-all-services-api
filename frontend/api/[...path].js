const ALLOWED_METHODS = new Set(["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"]);

module.exports = async function handler(req, res) {
  if (!ALLOWED_METHODS.has(req.method)) {
    res.setHeader("Allow", [...ALLOWED_METHODS].join(", "));
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", [...ALLOWED_METHODS].join(", "));
    return res.status(204).end();
  }

  const configuredOrigin = process.env.MULESOFT_API_URL;
  if (!configuredOrigin) {
    return res.status(503).json({
      error: "MuleSoft backend is not configured",
      help: "Set MULESOFT_API_URL in Vercel Project Settings > Environment Variables, then redeploy."
    });
  }

  let origin;
  try {
    origin = new URL(configuredOrigin);
    if (origin.protocol !== "https:") throw new Error("HTTPS is required");
  } catch {
    return res.status(500).json({ error: "MULESOFT_API_URL must be a valid HTTPS base URL." });
  }

  try {
    const incoming = new URL(req.url, "https://vercel.invalid");
    const upstreamPath = incoming.pathname.replace(/^\/api(?=\/|$)/, "") || "/";
    const upstreamUrl = new URL(upstreamPath + incoming.search, origin);

    const headers = {};
    for (const name of ["accept", "content-type", "authorization", "x-api-key", "x-correlation-id"]) {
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
