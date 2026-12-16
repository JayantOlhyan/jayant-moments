import type { EventDetails } from "@/lib/customer/event";

export function EventCard({ event, preview = false }: { event: EventDetails; preview?: boolean }) {
  const date = event.date
    ? new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" }).format(new Date(event.date))
    : null;
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-paper-raised text-foreground">
      <div className="flex h-2" aria-hidden="true">
        <div className="w-3/4" style={{ backgroundColor: event.accent }} />
        <div className="w-1/4" style={{ backgroundColor: event.secondary }} />
      </div>
      <div className="space-y-5 px-5 py-9 text-center sm:px-8">
        {event.host && <p className="text-sm font-medium">{event.host}</p>}
        {preview
          ? <h3 className="break-words font-display text-3xl text-primary">{event.title || "Your event title"}</h3>
          : <h1 className="break-words font-display text-4xl text-primary sm:text-5xl">{event.title}</h1>}
        {date && <p className="font-medium"><time dateTime={event.date}>{date}</time></p>}
        {event.message && <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{event.message}</p>}
        {event.schedule.filter((entry) => entry.label || entry.time || entry.venue).map((entry, index) => (
          <div key={index} className="space-y-1 border-t border-border pt-4">
            {entry.label && <p className="break-words font-semibold">{entry.label}</p>}
            {entry.time && <p className="break-words text-sm">{entry.time}</p>}
            {entry.venue && <p className="break-words text-sm">{entry.venue}</p>}
            {entry.map && !preview && <a href={entry.map} rel="noreferrer" className="inline-block py-2 text-sm font-semibold text-primary underline">Get directions</a>}
          </div>
        ))}
        {event.responseLink && !preview && <a href={event.responseLink} rel="noreferrer" className="inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">RSVP</a>}
      </div>
    </div>
  );
}
