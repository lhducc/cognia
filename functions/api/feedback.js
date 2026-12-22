const courses = {
  numera: ["Numera", 200, 120],
  forma: ["Forma", 250, 500],
  verba: ["Verba", 150, 150],
  prisma: ["Prisma", 160, 160],
};
const issues = [
  "Đáp án chưa chính xác",
  "Giải thích chưa hợp lý",
  "Đề bài thiếu hoặc sai dữ kiện",
  "Lỗi hiển thị",
  "Khác",
];
const reply = (status) =>
  Response.json({ ok: status === 200 }, { status, headers: { "Cache-Control": "no-store" } });
export async function onRequest({ request, env }) {
  if (request.method !== "POST") return reply(405);
  if (
    request.headers.get("Origin") !== new URL(request.url).origin ||
    request.headers.get("Content-Type")?.split(";")[0] !== "application/json"
  )
    return reply(403);
  const limit = 12288;
  if (Number(request.headers.get("Content-Length")) > limit || !request.body) return reply(413);
  let r;
  try {
    const reader = request.body.getReader(),
      decoder = new TextDecoder();
    let size = 0,
      body = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > limit) {
        await reader.cancel();
        return reply(413);
      }
      body += decoder.decode(value, { stream: true });
    }
    r = JSON.parse(body + decoder.decode());
  } catch {
    return reply(400);
  }
  if (!r || typeof r.module !== "string" || !Object.hasOwn(courses, r.module)) return reply(400);
  const [name, base, total] = courses[r.module];
  const { id, group, correct, selected, order, message, issue, requestId, version } = r;
  if (
    !Number.isInteger(id) ||
    id < 0 ||
    id >= base + total ||
    version !== "2.3" ||
    !issues.includes(issue) ||
    typeof requestId !== "string" ||
    !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(requestId) ||
    ![group, correct, selected, order, message].every(
      (x) => typeof x === "string" && !x.includes("\u0000"),
    ) ||
    !group ||
    group.length > 100 ||
    !correct ||
    !selected ||
    correct.length > 1500 ||
    selected.length > 1500 ||
    message.length > 500 ||
    (name === "Forma"
      ? order.split(",").sort().join(",") !== (id >= base ? "0,1,2,3,4" : "0,1,2,3")
      : order !== "")
  )
    return reply(400);
  const adv = id >= base;
  const code =
    name.slice(0, 3).toUpperCase() +
    "-" +
    (adv ? "ADV" : "BAS") +
    "-" +
    String(id + 1 - (adv ? base : 0)).padStart(3, "0");
  const url = env.FEEDBACK_URL,
    secret = env.FEEDBACK_SECRET;
  if (
    !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url) ||
    !secret ||
    secret.length < 32
  )
    return reply(503);
  try {
    const result = await fetch(url, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret,
        requestId,
        fields: [
          name,
          code,
          version,
          adv ? "Nâng cao" : "Cơ bản",
          group,
          correct,
          selected,
          order,
          issue,
          message,
        ],
      }),
      signal: AbortSignal.timeout(14500),
    });
    if (!result.ok) return reply(502);
    const answer = await result.json();
    return reply(answer.ok === true && answer.requestId === requestId ? 200 : 502);
  } catch {
    return reply(502);
  }
}
