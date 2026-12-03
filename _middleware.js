import { jwtVerify, createRemoteJWKSet } from "jose";

const encoder = new TextEncoder();

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  if (!url.pathname.startsWith("/api/")) return next();

  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!token) return new Response("Unauthorized", { status: 401 });

  try {
    const teamDomain = env.ACCESS_TEAM_DOMAIN;
    const audience = env.ACCESS_AUD;
    if (!teamDomain || !audience) throw new Error("Missing Access configuration");
    const issuer = `https://${teamDomain}`;
    const jwks = createRemoteJWKSet(new URL(`${issuer}/cdn-cgi/access/certs`));
    const { payload } = await jwtVerify(token, jwks, { issuer, audience });

    const email = String(payload.email || "").toLowerCase();
    const user = await env.DB.prepare(
      "SELECT id, email, name, role, active FROM users WHERE lower(email)=? AND active=1"
    ).bind(email).first();

    if (!user) return new Response("Forbidden", { status: 403 });
    context.data.user = user;
    return next();
  } catch (error) {
    return new Response("Unauthorized", { status: 401 });
  }
}
