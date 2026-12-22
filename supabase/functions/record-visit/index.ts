import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function sha256(value: string) {
  const bytes = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim()
    ?? req.headers.get("cf-connecting-ip")
    ?? "unknown";
  const day = new Date().toISOString().slice(0, 10);
  const visitorHash = await sha256(`${ip}:${day}`);
  const url = Deno.env.get("SUPABASE_URL")!;
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const db = createClient(url, key);
  await db.from("site_visits").upsert({ visitor_hash: visitorHash, seen_at: new Date().toISOString() }, { onConflict: "visitor_hash" });
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { count } = await db.from("site_visits").select("*", { count: "exact", head: true }).gte("seen_at", since);
  return new Response(JSON.stringify({ visits: count ?? 0 }), {
    headers: { ...cors, "Content-Type": "application/json" },
  });
});
