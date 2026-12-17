import {
  ALLOWED_TYPES,
  MAX_PHOTO_BYTES,
  generateId,
  getCorsHeaders,
  jsonResponse,
} from "../../lib/photo-utils.js";

export async function onRequestOptions({ request, env }) {
  return new Response(null, {
    status: 204,
    headers: getCorsHeaders(request, env),
  });
}

export async function onRequestPost({ request, env }) {
  const corsHeaders = getCorsHeaders(request, env);

  if (!env.PHOTOS) {
    return jsonResponse({ error: "KV namespace PHOTOS is not bound" }, 500, corsHeaders);
  }

  if (env.UPLOAD_TOKEN && request.headers.get("X-Upload-Token") !== env.UPLOAD_TOKEN) {
    return jsonResponse({ error: "Unauthorized upload token" }, 401, corsHeaders);
  }

  const rawContentType = (request.headers.get("Content-Type") || "")
    .split(";")[0]
    .trim()
    .toLowerCase();

  if (!ALLOWED_TYPES[rawContentType]) {
    return jsonResponse(
      { error: "Unsupported image type. Allowed: image/jpeg, image/png, image/webp." },
      400,
      corsHeaders
    );
  }

  const bytes = await request.arrayBuffer();
  if (!bytes || bytes.byteLength === 0) {
    return jsonResponse({ error: "Empty request body" }, 400, corsHeaders);
  }
  if (bytes.byteLength > MAX_PHOTO_BYTES) {
    return jsonResponse(
      { error: `Photo exceeds ${MAX_PHOTO_BYTES / (1024 * 1024)} MB limit` },
      413,
      corsHeaders
    );
  }

  const id = generateId(12);
  const ttl = Math.max(60, parseInt(env.PHOTO_TTL_SECONDS || "86400", 10) || 86400);

  await env.PHOTOS.put(id, bytes, {
    expirationTtl: ttl,
    metadata: {
      contentType: rawContentType,
      createdAt: Date.now(),
    },
  });

  const baseUrl = (env.PUBLIC_BASE_URL || new URL(request.url).origin).replace(/\/+$/, "");

  return jsonResponse(
    {
      id,
      downloadUrl: `${baseUrl}/d/${id}`,
      imageUrl: `${baseUrl}/img/${id}`,
      expiresInSeconds: ttl,
    },
    200,
    corsHeaders
  );
}
