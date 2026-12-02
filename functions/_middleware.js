// Cá nhân hóa mô tả khi gửi link kèm ?to=Tên: đổi chữ "bạn" thành tên khách trong description/og:description.
export async function onRequest(context) {
  const res = await context.next();
  const url = new URL(context.request.url);
  const to = (url.searchParams.get("to") || "").replace(/\s+/g, " ").trim().slice(0, 80);
  const type = res.headers.get("content-type") || "";
  if (!to || !type.includes("text/html")) return res;

  const swap = (el) => {
    const c = el.getAttribute("content");
    if (c && c.includes("mời bạn")) el.setAttribute("content", c.replace("mời bạn", "mời " + to));
  };
  return new HTMLRewriter()
    .on('meta[name="description"]', { element: swap })
    .on('meta[property="og:description"]', { element: swap })
    .transform(res);
}
