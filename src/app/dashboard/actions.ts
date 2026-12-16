"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect, notFound } from "next/navigation";
import { linkIdSchema } from "@/lib/payments/razorpay";
import { packageLimits, workspaceSchema } from "@/lib/customer/event";
import {
  authorizedOrder, customerConfig, emptyWorkspace, guestSlug, orderCookie,
  paidOrder, readWorkspace, saveWorkspace, SESSION_SECONDS, signOrder, validOrderToken,
} from "@/lib/customer/workspace";

export async function openPaidWorkspace(order: string, grant: string) {
  const config = customerConfig();
  if (!config || !linkIdSchema.safeParse(order).success || typeof grant !== "string" ||
    !validOrderToken(config, order, "open", grant) || !await paidOrder(config, order)) notFound();

  (await cookies()).set(orderCookie(order), signOrder(config, order, "session", SESSION_SECONDS), {
    httpOnly: true, secure: true, sameSite: "lax", maxAge: SESSION_SECONDS, path: "/",
  });
  redirect(`/dashboard/${order}`);
}

export interface WorkspaceFeedback {
  message: string;
  error: boolean;
}

export async function updateWorkspace(order: string, _previous: WorkspaceFeedback, form: FormData): Promise<WorkspaceFeedback> {
  try {
    const access = await authorizedOrder(order);
    if (!access) return { error: true, message: "Your workspace session has ended. Reopen the confirmed payment receipt." };
    const { config, payment } = access;
    const slug = guestSlug(config, order);
    const stored = await readWorkspace(config, slug);
    if (!stored) return { error: true, message: "Workspace unavailable." };
    const current = stored.value ?? emptyWorkspace();
    const limits = packageLimits(payment.tier);
    const intent = form.get("intent");
    const text = (key: string) => String(form.get(key) ?? "");

    if (intent !== "save" && intent !== "publish" && intent !== "hide") {
      return { error: true, message: "Choose a workspace action." };
    }

    let next = current;
    if (intent === "hide") {
      next = { ...current, published: null };
    } else {
      const schedule = Array.from({ length: limits.entries }, (_, i) => ({
        label: text(`slot-${i}-label`), time: text(`slot-${i}-time`),
        venue: text(`slot-${i}-venue`), map: limits.directions ? text(`slot-${i}-map`) : "",
      }));
      const validated = workspaceSchema.safeParse({
        ...current, contactName: text("contactName"), contactEmail: text("contactEmail"),
        studioNotes: text("studioNotes"),
        draft: {
          title: text("title"), host: text("host"), message: text("message"),
          accent: text("accent"), secondary: text("secondary"), date: text("date"), schedule,
          responseLink: limits.response ? text("responseLink") : "",
        },
      });
      if (!validated.success) return { error: true, message: "Check the form. Enter a valid email, date and web links beginning with https:// or http://." };
      next = validated.data;

      if (intent === "publish") {
        if (!limits.hostingDays || !next.draft.title || !next.draft.date) {
          return { error: true, message: "Publishing requires a hosting package, event title and event date." };
        }
        const start = current.firstPublishedAt ?? (
          current.published ? current.published.expiresAt - limits.hostingDays * 86400000 : Date.now()
        );
        const expiresAt = start + limits.hostingDays * 86400000;
        if (expiresAt <= Date.now()) return { error: true, message: "The hosting period has ended." };
        next = { ...next, firstPublishedAt: start, published: { event: next.draft, expiresAt } };
      }
    }
    if (!await saveWorkspace(config, stored.key, stored.raw, next)) {
      return { error: true, message: "This workspace changed while you were editing. Reload before trying again." };
    }
    revalidatePath(`/dashboard/${order}`);
    revalidatePath(`/guest/${slug}`);
    return { error: false, message: intent === "publish" ? "Guest page published." : intent === "hide" ? "Guest page unpublished." : "Draft and contact details saved." };
  } catch {
    return { error: true, message: "We couldn’t save your changes. Please try again." };
  }
}
