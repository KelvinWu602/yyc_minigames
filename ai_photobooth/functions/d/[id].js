import { ALLOWED_TYPES, ID_PATTERN } from "../../lib/photo-utils.js";

function renderNotFoundPage() {
  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>相片已過期或不存在 · AI PHOTO BOOTH</title>
  <style>
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans TC", sans-serif; }
    body {
      margin: 0; min-height: 100vh; padding: 24px;
      display: flex; align-items: center; justify-content: center;
      background: #050814; color: #f8fafc;
      background-image: radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.16), transparent 45%),
                        radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.16), transparent 45%);
    }
    .card {
      width: 100%; max-width: 420px; text-align: center; padding: 28px 22px;
      border-radius: 20px; background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(56, 189, 248, 0.28);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
    }
    h1 { margin: 0 0 10px; font-size: 20px; color: #e0f2fe; }
    p { margin: 0; font-size: 14px; line-height: 1.6; color: #94a3b8; }
  </style>
</head>
<body>
  <div class="card">
    <h1>相片已過期或不存在</h1>
    <p>此下載連結可能已超過 24 小時有效期限，或網址不正確。請返回 AI Photo Booth 重新拍攝或生成相片。</p>
  </div>
</body>
</html>`;
}

function renderDownloadPage(id, ext, contentType) {
  const filename = `yyc-photobooth-${id}.${ext}`;
  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>下載你的 AI 相片 · YYC Technology Week</title>
  <style>
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans TC", sans-serif; }
    body {
      margin: 0; min-height: 100vh; padding: 20px 16px 32px;
      background: #050814; color: #f8fafc;
      background-image:
        radial-gradient(circle at 15% 20%, rgba(56, 189, 248, 0.18), transparent 40%),
        radial-gradient(circle at 85% 80%, rgba(139, 92, 246, 0.18), transparent 45%),
        linear-gradient(rgba(56, 189, 248, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(56, 189, 248, 0.05) 1px, transparent 1px);
      background-size: 100% 100%, 100% 100%, 36px 36px, 36px 36px;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
    }
    .wrap {
      width: 100%; max-width: 440px;
      display: flex; flex-direction: column; align-items: center; gap: 16px;
    }
    .brand {
      display: flex; align-items: center; gap: 10px;
      font-size: 15px; font-weight: 800; letter-spacing: 0.6px;
      color: #e0f2fe; text-align: center;
    }
    .dot {
      width: 9px; height: 9px; border-radius: 50%;
      background: #38bdf8; box-shadow: 0 0 12px #38bdf8;
    }
    .frame {
      width: 100%; padding: 8px; border-radius: 18px;
      background: linear-gradient(135deg, rgba(56, 189, 248, 0.35), rgba(139, 92, 246, 0.35));
      box-shadow: 0 18px 45px rgba(0, 0, 0, 0.55);
    }
    .frame img {
      width: 100%; height: auto; display: block;
      border-radius: 12px; background: #fff;
    }
    .actions {
      width: 100%; display: flex; flex-direction: column; gap: 10px;
    }
    .btn {
      width: 100%; padding: 14px 18px; border-radius: 14px; border: none;
      font-size: 16px; font-weight: 700; text-decoration: none;
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      cursor: pointer; color: #fff;
    }
    .btn-primary {
      background: linear-gradient(135deg, #0284c7, #2563eb);
      box-shadow: 0 8px 24px rgba(37, 99, 235, 0.45);
    }
    .btn-secondary {
      background: rgba(30, 41, 59, 0.85);
      border: 1px solid rgba(56, 189, 248, 0.35);
      color: #e0f2fe;
    }
    .hint {
      margin: 0; font-size: 12.5px; line-height: 1.6;
      color: #94a3b8; text-align: center;
    }
  </style>
</head>
<body>
  <main class="wrap">
    <div class="brand">
      <span class="dot"></span>
      <span>AI PHOTO BOOTH · YYC Technology Week</span>
    </div>
    <div class="frame">
      <img id="photoImg" src="/img/${id}" alt="AI Photo Booth 4R Photo" />
    </div>
    <div class="actions">
      <a class="btn btn-primary" href="/img/${id}?download=1" download="${filename}">⬇️ 下載相片</a>
      <button id="shareBtn" type="button" class="btn btn-secondary" hidden>📤 儲存 / 分享相片</button>
    </div>
    <p class="hint">
      iPhone 用戶亦可長按上方相片，選擇「加入照片」儲存至相簿。<br />
      此下載連結將於 24 小時後自動失效。
    </p>
  </main>
  <script>
    (async () => {
      const shareBtn = document.getElementById("shareBtn");
      if (!navigator.share || !navigator.canShare) return;
      try {
        const probeFile = new File([new Uint8Array([1])], ${JSON.stringify(filename)}, {
          type: ${JSON.stringify(contentType)},
        });
        if (!navigator.canShare({ files: [probeFile] })) return;
        shareBtn.hidden = false;
        shareBtn.addEventListener("click", async () => {
          shareBtn.disabled = true;
          try {
            const res = await fetch("/img/${id}");
            const blob = await res.blob();
            const file = new File([blob], ${JSON.stringify(filename)}, {
              type: blob.type || ${JSON.stringify(contentType)},
            });
            await navigator.share({ files: [file], title: "AI Photo Booth" });
          } catch (err) {
            if (err && err.name !== "AbortError") {
              console.error(err);
            }
          } finally {
            shareBtn.disabled = false;
          }
        });
      } catch (_) {}
    })();
  </script>
</body>
</html>`;
}

export async function onRequestGet({ env, params }) {
  const id = params?.id || "";
  if (!ID_PATTERN.test(id) || !env.PHOTOS) {
    return new Response(renderNotFoundPage(), {
      status: 404,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  const { value, metadata } = await env.PHOTOS.getWithMetadata(id, {
    type: "arrayBuffer",
  });

  if (!value) {
    return new Response(renderNotFoundPage(), {
      status: 404,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  const contentType = metadata?.contentType || "image/jpeg";
  const ext = ALLOWED_TYPES[contentType] || "jpg";

  return new Response(renderDownloadPage(id, ext, contentType), {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
