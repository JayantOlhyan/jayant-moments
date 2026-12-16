import { ImageResponse } from "next/og";
import { authorizedOrder, guestSlug, readWorkspace } from "@/lib/customer/workspace";

export async function GET(_request: Request, { params }: { params: Promise<{ order: string }> }) {
  const { order } = await params;
  const access = await authorizedOrder(order);
  if (!access) return new Response(null, { status: 404 });
  const { config } = access;
  const draft = (await readWorkspace(config, guestSlug(config, order)))?.value?.draft;
  if (!draft?.title) return new Response("Save an invitation title in the dashboard first.", { status: 409 });

  const date = draft.date ? new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" }).format(new Date(draft.date)) : "";
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", padding: "72px", textAlign: "center", background: "#F7F1E8", color: "#402333", borderTop: `18px solid ${draft.accent}`, borderBottom: `12px solid ${draft.secondary}`, gap: 18 }}>
      <div style={{ fontSize: 32 }}>{draft.host}</div>
      <div style={{ fontSize: draft.title.length > 45 ? 54 : 74, overflowWrap: "break-word", maxWidth: "100%" }}>{draft.title}</div>
      <div style={{ fontSize: 34 }}>{date}</div>
      {draft.schedule.filter((entry) => entry.label || entry.time || entry.venue).map((entry, index) => (
        <div key={index} style={{ fontSize: 26, maxWidth: "100%" }}>{[entry.label, entry.time, entry.venue].filter(Boolean).join(" · ")}</div>
      ))}
    </div>,
    { width: 1080, height: 1080, headers: {
      "Content-Disposition": "attachment; filename=jayant-moments-invitation.png",
      "Cache-Control": "private, no-store",
    } },
  );
}
