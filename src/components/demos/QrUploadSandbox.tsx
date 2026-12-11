"use client";

import * as React from "react";
import { Check, QrCode, ShieldCheck, Trash2, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SandboxPhoto {
  id: string;
  title: string;
  caption: string;
  src: string;
  isObjectUrl: boolean;
  status: "pending" | "approved" | "rejected";
  uploadedAt: string;
}

const INITIAL_SAMPLE_PHOTOS: SandboxPhoto[] = [
  {
    id: "sample-1",
    title: "Courtyard Ceremony",
    caption: "Sample guest capture — approved in live wall",
    src: "/media/occasions/01-wedding.webp",
    isObjectUrl: false,
    status: "approved",
    uploadedAt: "Sample",
  },
  {
    id: "sample-2",
    title: "Family Gathering",
    caption: "Sample guest capture — awaiting moderation",
    src: "/media/occasions/08-outdoor-gathering.webp",
    isObjectUrl: false,
    status: "pending",
    uploadedAt: "Sample",
  },
];

const MAX_SANDBOX_UPLOADS = 5;
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);

export function QrUploadSandbox() {
  const [photos, setPhotos] = React.useState<SandboxPhoto[]>(INITIAL_SAMPLE_PHOTOS);
  const [guestName, setGuestName] = React.useState("");
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [viewMode, setViewMode] = React.useState<"gallery" | "moderation">("gallery");
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    return () => {
      for (const item of photos) {
        if (item.isObjectUrl) URL.revokeObjectURL(item.src);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const userUploadCount = photos.filter((p) => p.isObjectUrl).length;
  const approvedPhotos = photos.filter((p) => p.status === "approved");
  const pendingPhotos = photos.filter((p) => p.status === "pending");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (userUploadCount >= MAX_SANDBOX_UPLOADS) {
      setErrorMsg(`Demo limit reached (${MAX_SANDBOX_UPLOADS} session uploads max).`);
      return;
    }

    if (!ALLOWED_MIME.has(file.type)) {
      setErrorMsg("Please choose a JPEG, PNG, or WebP image file.");
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setErrorMsg("Demo upload limit is 5 MB per photo.");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const label = guestName.trim() || "Guest";
    const newPhoto: SandboxPhoto = {
      id: `upload-${Date.now()}`,
      title: file.name.slice(0, 40),
      caption: `Uploaded by ${label} — awaiting moderation`,
      src: objectUrl,
      isObjectUrl: true,
      status: "pending",
      uploadedAt: "Just now",
    };

    setPhotos((prev) => [newPhoto, ...prev]);
    setViewMode("moderation");
  };

  const addOneClickSample = () => {
    setErrorMsg(null);
    if (photos.length >= 8) {
      setErrorMsg("Demo gallery limit reached. Clear or moderate existing items.");
      return;
    }
    const label = guestName.trim() || "Demo Guest";
    setPhotos((prev) => [
      {
        id: `demo-${Date.now()}`,
        title: "Celebration Toast",
        caption: `Added by ${label} — awaiting moderation`,
        src: "/media/occasions/07-family-gathering.webp",
        isObjectUrl: false,
        status: "pending",
        uploadedAt: "Just now",
      },
      ...prev,
    ]);
    setViewMode("moderation");
  };

  const updateStatus = (id: string, status: "approved" | "rejected") => {
    setPhotos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item)),
    );
  };

  const resetSandbox = () => {
    for (const item of photos) {
      if (item.isObjectUrl) URL.revokeObjectURL(item.src);
    }
    setPhotos(INITIAL_SAMPLE_PHOTOS);
    setErrorMsg(null);
  };

  return (
    <div className="rounded-[28px] border border-border bg-paper-raised p-6 shadow-[var(--shadow-soft)] sm:p-8">
      <div className="grid gap-6 border-b border-border pb-6 lg:grid-cols-12 lg:items-center">
        <div className="flex items-center gap-5 lg:col-span-5">
          {/* Clean SVG QR demonstration mark */}
          <div className="shrink-0 rounded-[18px] border border-border bg-background p-3">
            <QrCode className="size-20 text-plum" aria-hidden="true" />
            <p className="mt-1 text-center text-[10px] font-bold text-muted-foreground">
              DEMO QR
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-muted-foreground">
              Browser-only QR upload sandbox
            </p>
            <h3 className="mt-1 font-display text-2xl text-primary">
              Scan, upload &amp; moderate
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Photos stay strictly inside your browser session and reset on
              reload. Never exposes production customer media.
            </p>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="qr-guest-name" className="sr-only">
              Guest name (optional)
            </label>
            <input
              id="qr-guest-name"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Your name (optional)"
              className="min-h-11 flex-1 rounded-full border border-border bg-background px-4 text-sm text-foreground"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Upload permitted demo photo"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground hover:bg-plum-hover"
            >
              <Upload className="size-4" aria-hidden="true" />
              Upload sample photo
            </button>
            <button
              type="button"
              onClick={addOneClickSample}
              className="inline-flex min-h-11 items-center rounded-full border border-primary px-4 py-2 text-xs font-bold text-primary hover:bg-rose-soft/40"
            >
              Simulate guest upload
            </button>
          </div>

          {errorMsg ? (
            <p role="alert" className="text-xs font-bold text-error">
              {errorMsg}
            </p>
          ) : (
            <p className="text-[11px] text-muted-foreground">
              Permitted: JPEG, PNG, WebP up to 5 MB · Max {MAX_SANDBOX_UPLOADS}{" "}
              session uploads ({userUploadCount}/{MAX_SANDBOX_UPLOADS} used).
            </p>
          )}
        </div>
      </div>

      {/* View Switcher: Approved Gallery vs Moderation Queue */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Sandbox view" className="flex gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "gallery"}
            onClick={() => setViewMode("gallery")}
            className={cn(
              "min-h-11 rounded-full border px-4 py-2 text-xs font-bold transition-colors",
              viewMode === "gallery"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-primary",
            )}
          >
            Live Demo Gallery ({approvedPhotos.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "moderation"}
            onClick={() => setViewMode("moderation")}
            className={cn(
              "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-colors",
              viewMode === "moderation"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-primary",
            )}
          >
            <ShieldCheck className="size-4" aria-hidden="true" />
            Moderation Queue ({pendingPhotos.length} pending)
          </button>
        </div>

        <button
          type="button"
          onClick={resetSandbox}
          className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-muted-foreground underline underline-offset-4 hover:text-primary"
        >
          <Trash2 className="size-3.5" aria-hidden="true" />
          Reset sandbox
        </button>
      </div>

      {viewMode === "gallery" ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {approvedPhotos.map((photo) => (
            <figure
              key={photo.id}
              className="overflow-hidden rounded-[18px] border border-border bg-background"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.title}
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="p-3 text-xs">
                <p className="font-bold text-primary">{photo.title}</p>
                <p className="text-muted-foreground">{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] border border-border bg-background p-3.5"
            >
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="size-16 rounded-[12px] object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-primary">{photo.title}</p>
                  <p className="text-xs text-muted-foreground">{photo.caption}</p>
                  <span className="mt-1 inline-block rounded-full bg-paper-raised px-2.5 py-0.5 text-[11px] font-bold text-muted-foreground">
                    Status: {photo.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateStatus(photo.id, "approved")}
                  className="inline-flex min-h-10 items-center gap-1 rounded-full bg-success px-3.5 py-1.5 text-xs font-bold text-paper"
                >
                  <Check className="size-3.5" aria-hidden="true" />
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(photo.id, "rejected")}
                  className="inline-flex min-h-10 items-center gap-1 rounded-full border border-error/50 px-3.5 py-1.5 text-xs font-bold text-error"
                >
                  <X className="size-3.5" aria-hidden="true" />
                  Hide
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
