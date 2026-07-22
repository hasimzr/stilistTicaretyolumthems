import { NextRequest, NextResponse } from "next/server";

async function handlePaytrResponse(request: NextRequest) {
  let orderId = "";
  let status = "success";
  let failedReason = "";

  try {
    const contentType = request.headers.get("content-type") || "";
    
    if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      orderId = formData.get("merchant_oid")?.toString() || formData.get("orderId")?.toString() || "";
      status = formData.get("status")?.toString() || "success";
      failedReason = formData.get("failed_reason_msg")?.toString() || "";
    } else {
      const { searchParams } = new URL(request.url);
      orderId = searchParams.get("merchant_oid") || searchParams.get("orderId") || "";
      status = searchParams.get("status") || "success";
    }
  } catch (err) {
    console.error("PayTR callback parse error:", err);
  }

  const redirectUrl = orderId
    ? `/cart?orderId=${encodeURIComponent(orderId)}${status === "failed" ? "&status=failed" : ""}`
    : `/cart`;

  const html = `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Yönlendiriliyorsunuz...</title>
</head>
<body>
    <script type="text/javascript">
        (function() {
            var targetUrl = "${redirectUrl}";
            if (window.top && window.top !== window) {
                window.top.location.href = targetUrl;
            } else {
                window.location.href = targetUrl;
            }
        })();
    </script>
    <p style="font-family: sans-serif; text-align: center; margin-top: 50px;">
        Ödeme işlemi tamamlandı, ana sayfaya yönlendiriliyorsunuz...
    </p>
</body>
</html>`;

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-cache, no-store, must-revalidate",
    },
  });
}

export async function POST(request: NextRequest) {
  return handlePaytrResponse(request);
}

export async function GET(request: NextRequest) {
  return handlePaytrResponse(request);
}
