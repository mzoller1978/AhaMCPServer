const BASE_URL = () =>
  `https://${process.env.AHA_SUBDOMAIN}.aha.io/api/v1`;

export async function ahaRequest(
  method: "GET" | "POST" | "PUT" | "DELETE",
  path: string,
  body?: object,
  query?: Record<string, string>
): Promise<any> {
  const url = new URL(`${BASE_URL()}${path}`);
  if (query) {
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined && v !== "") url.searchParams.set(k, v);
    });
  }

  const res = await fetch(url.toString(), {
    method,
    headers: {
      Authorization: `Bearer ${process.env.AHA_API_KEY}`,
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "Aha-MCP-Server (mcp-integration)",
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 429) {
    const reset = res.headers.get("X-Ratelimit-Reset");
    const wait = reset
      ? Math.max(parseInt(reset) * 1000 - Date.now(), 1000)
      : 5000;
    await new Promise((r) => setTimeout(r, wait));
    return ahaRequest(method, path, body, query);
  }

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Aha! API ${res.status}: ${err}`);
  }

  if (res.status === 204) return {};
  return res.json();
}
