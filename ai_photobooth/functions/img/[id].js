import { ALLOWED_TYPES, ID_PATTERN } from "../../lib/photo-utils.js";

export async function onRequestGet({ request, env, params }) {
  const id = params?.id || "";
  if (!ID_PATTERN.test(id)) {
    return new Response("Invalid photo ID", { status: 400 });
  }

  if (!env.PHOTOS) {
    return new Response("KV namespace PHOTOS is not bound", { status: 500 });
  }

  const { value, metadata } = await env.PHOTOS.getWithMetadata(id, {
    type: "arrayBuffer",
  });

  if (!value) {
    return new Response("Photo not found or expired", { status: 404 });
  }

  const contentType = metadata?.contentType || "image/jpeg";
  const ext = ALLOWED_TYPES[contentType] || "jpg";
  const headers = new Headers({
    "Content-Type": contentType,
    "Cache-Control": "public, max-age=3600",
    "X-Content-Type-Options": "nosniff",
  });

  if (new URL(request.url).searchParams.get("download") === "1") {
    headers.set(
      "Content-Disposition",
      `attachment; filename="yyc-photobooth-${id}.${ext}"`
    );
  }

  return new Response(value, { status: 200, headers });
}
