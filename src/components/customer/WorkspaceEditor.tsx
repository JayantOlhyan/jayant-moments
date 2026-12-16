"use client";

import { useActionState, useState } from "react";
import { updateWorkspace } from "@/app/dashboard/actions";
import { eventDetailsSchema, packageLimits, type Workspace } from "@/lib/customer/event";
import { EventCard } from "./EventCard";

const fieldClass = "mt-1 block w-full min-w-0 rounded-lg border border-border bg-background px-3 py-2 text-sm";

export function WorkspaceEditor({ order, tier, initial, guestUrl, published }: {
  order: string;
  tier: string;
  initial: Workspace;
  guestUrl: string;
  published: boolean;
}) {
  const [state, action, pending] = useActionState(updateWorkspace.bind(null, order), { error: false, message: "" });
  const [preview, setPreview] = useState(initial.draft);
  const [copied, setCopied] = useState(false);
  const [fields, setFields] = useState<Record<string, string>>(() => ({
    title: initial.draft.title, host: initial.draft.host, date: initial.draft.date,
    accent: initial.draft.accent, secondary: initial.draft.secondary, message: initial.draft.message, responseLink: initial.draft.responseLink,
    contactName: initial.contactName, contactEmail: initial.contactEmail, studioNotes: initial.studioNotes,
    ...Object.fromEntries(initial.draft.schedule.flatMap((slot, index) =>
      Object.entries(slot).map(([field, value]) => [`slot-${index}-${field}`, value]),
    )),
  }));
  const limits = packageLimits(tier);

  function updatePreview(form: HTMLFormElement) {
    const values = new FormData(form);
    setFields(Object.fromEntries(Array.from(values, ([name, value]) => [name, String(value)])));
    const text = (name: string) => String(values.get(name) ?? "");
    const result = eventDetailsSchema.safeParse({
      title: text("title"), host: text("host"), date: text("date"), message: text("message"),
      accent: text("accent"), secondary: text("secondary"), responseLink: limits.response ? text("responseLink") : "",
      schedule: Array.from({ length: limits.entries }, (_, index) => ({
        label: text(`slot-${index}-label`), time: text(`slot-${index}-time`),
        venue: text(`slot-${index}-venue`), map: limits.directions ? text(`slot-${index}-map`) : "",
      })),
    });
    if (result.success) setPreview(result.data);
  }

  function field(name: string) {
    return { name, value: fields[name] ?? "", onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (event.currentTarget.form) updatePreview(event.currentTarget.form);
    } };
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(guestUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <form action={action} className="min-w-0 space-y-6">
        <fieldset disabled={pending} className="min-w-0 space-y-4 rounded-2xl border border-border bg-paper-raised p-5 sm:p-7">
          <legend className="sr-only">Guest-facing details</legend>
          <h2 className="font-display text-2xl text-primary">Event details</h2>
          <p className="text-sm text-muted-foreground">{limits.hostingDays
            ? "These details appear on the guest page when you publish."
            : "These details are used in your saved invitation artwork."}</p>
          <label className="block text-sm font-medium">Event title
            <input className={fieldClass} {...field("title")} maxLength={100} />
          </label>
          <label className="block text-sm font-medium">Host or organization
            <input className={fieldClass} {...field("host")} maxLength={100} />
          </label>
          <label className="block text-sm font-medium">Event date
            <input className={fieldClass} {...field("date")} type="date" />
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className="block text-sm font-medium">Primary brand colour
              <input className="mt-1 block h-10 w-full rounded-lg border border-border bg-background px-2" {...field("accent")} type="color" />
            </label>
            <label className="block text-sm font-medium">Secondary brand colour
              <input className="mt-1 block h-10 w-full rounded-lg border border-border bg-background px-2" {...field("secondary")} type="color" />
            </label>
          </div>
          <label className="block text-sm font-medium">Invitation message
            <textarea className={fieldClass} {...field("message")} rows={3} maxLength={800} />
          </label>
          {Array.from({ length: limits.entries }, (_, index) => (
            <fieldset key={index} className="min-w-0 space-y-3 rounded-xl border border-border px-4 pb-4">
              <legend className="px-2 text-sm font-semibold">Schedule {limits.entries > 1 ? index + 1 : ""}</legend>
              <label className="block text-sm">Name
                <input className={fieldClass} {...field(`slot-${index}-label`)} maxLength={80} />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block min-w-0 text-sm">Time
                  <input className={fieldClass} {...field(`slot-${index}-time`)} maxLength={50} />
                </label>
                <label className="block min-w-0 text-sm">Venue
                  <input className={fieldClass} {...field(`slot-${index}-venue`)} maxLength={120} />
                </label>
              </div>
              {limits.directions && <label className="block text-sm">Map link
                <input className={fieldClass} {...field(`slot-${index}-map`)} type="url" maxLength={500} />
              </label>}
            </fieldset>
          ))}
          {limits.response && <label className="block text-sm font-medium">RSVP form link
            <input className={fieldClass} {...field("responseLink")} type="url" maxLength={500} />
          </label>}
        </fieldset>

        <fieldset disabled={pending} className="min-w-0 space-y-4 rounded-2xl border border-border bg-paper-raised p-5 sm:p-7">
          <legend className="sr-only">Private project contact</legend>
          <h2 className="font-display text-2xl text-primary">Private project details</h2>
          <label className="block text-sm font-medium">Contact name
            <input className={fieldClass} {...field("contactName")} maxLength={100} autoComplete="name" />
          </label>
          <label className="block text-sm font-medium">Contact email
            <input className={fieldClass} {...field("contactEmail")} type="email" maxLength={180} autoComplete="email" />
          </label>
          <label className="block text-sm font-medium">Project notes
            <textarea className={fieldClass} {...field("studioNotes")} rows={3} maxLength={1200} />
          </label>
        </fieldset>

        <div className="flex flex-wrap gap-3">
          <button disabled={pending} name="intent" value="save" className="rounded-full border border-primary px-5 py-3 text-sm font-semibold text-primary">Save draft</button>
          {limits.hostingDays > 0 && <button disabled={pending} name="intent" value="publish" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">{published ? "Publish updates" : "Publish guest page"}</button>}
          {published && <button disabled={pending} formNoValidate name="intent" value="hide" className="px-2 py-3 text-sm font-semibold text-primary underline">Unpublish</button>}
        </div>
        {(pending || state.message) && <p role={state.error ? "alert" : "status"} className={state.error ? "text-sm text-destructive" : "text-sm text-foreground"}>{pending ? "Saving…" : state.message}</p>}
      </form>

      <aside className="min-w-0 space-y-4 lg:sticky lg:top-24" aria-label="Preview and sharing">
        <h2 className="font-display text-2xl text-primary">Guest preview</h2>
        <EventCard event={preview} preview />
        <section className="space-y-3 rounded-xl border border-border bg-paper-raised p-5">
          <h3 className="font-display text-xl text-primary">Share links</h3>
          <a className="block text-sm font-semibold text-primary underline" href={`/dashboard/${order}/invitation`}>Download saved invitation artwork</a>
          {published ? <>
            <a href={guestUrl} target="_blank" rel="noreferrer" className="block break-all text-sm font-semibold text-primary underline">Open live guest page</a>
            <button type="button" className="rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary" onClick={copy}>{copied ? "Link copied" : "Copy guest link"}</button>
            <p className="break-all text-sm text-muted-foreground">{guestUrl}</p>
          </> : <p className="text-sm text-muted-foreground">{limits.hostingDays ? "Your guest page link appears after publishing." : "Save a draft with an event title to download a shareable invitation."}</p>}
          {initial.published && !published && <p className="text-sm text-muted-foreground">The guest page’s hosting period has ended.</p>}
        </section>
      </aside>
    </div>
  );
}
