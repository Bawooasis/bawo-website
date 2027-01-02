import { useState, type FormEvent } from "react";
import { fromNyDatetimeLocal } from "../portal/events/eventStatus";

/**
 * Partners send one event at a time. It is saved as a draft for review in the
 * admin portal and shows in the BawoSocial app only after it is approved.
 */

const CATEGORIES = [
  "Nightlife",
  "Music",
  "Food",
  "Arts & culture",
  "Faith",
  "Networking",
  "Sports",
  "Family",
  "Education",
  "Other",
];

const INPUT =
  "mt-1 w-full rounded-xl border border-[#F5B82E]/25 bg-[#160F24] px-3 py-2.5";

const EMPTY = {
  name: "",
  email: "",
  organization: "",
  title: "",
  startsLocal: "",
  endsLocal: "",
  venueName: "",
  location: "",
  city: "New York",
  url: "",
  imageUrl: "",
  category: "",
  description: "",
  company_site: "",
};

export default function PartnerEventForm({ partnerType }: { partnerType: string }) {
  const [form, setForm] = useState(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const set = (key: keyof typeof EMPTY) => (value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setNotice("");
    setError("");
    try {
      const startsAt = fromNyDatetimeLocal(form.startsLocal);
      if (!startsAt) throw new Error("Please add when the event starts");
      const endsAt = form.endsLocal ? fromNyDatetimeLocal(form.endsLocal) : null;

      const response = await fetch("/api/partner-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          organization: form.organization,
          partnerType,
          title: form.title,
          startsAt,
          endsAt,
          venueName: form.venueName,
          location: form.location,
          city: form.city,
          url: form.url,
          imageUrl: form.imageUrl,
          category: form.category,
          description: form.description,
          company_site: form.company_site,
        }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || "Could not send your event");
      }
      setNotice(
        "Got it. Your event is with the BawoSocial team for review, and it goes live in the app once it's approved.",
      );
      setForm((current) => ({
        ...EMPTY,
        name: current.name,
        email: current.email,
        organization: current.organization,
        city: current.city,
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your event");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="dir-card space-y-3 p-6" onSubmit={onSubmit} aria-labelledby="partner-event-title">
      <h3 id="partner-event-title" className="text-lg font-bold">
        Send us an event
      </h3>
      <p className="text-sm text-[#F7F2EA]/70">
        One event at a time. Every event is reviewed by hand before it shows in
        the BawoSocial app.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          Your name
          <input required className={INPUT} value={form.name} onChange={(e) => set("name")(e.target.value)} />
        </label>
        <label className="block text-sm">
          Email
          <input required type="email" className={INPUT} value={form.email} onChange={(e) => set("email")(e.target.value)} />
        </label>
      </div>
      <label className="block text-sm">
        Organization / brand
        <input required className={INPUT} value={form.organization} onChange={(e) => set("organization")(e.target.value)} />
      </label>
      <label className="block text-sm">
        Event name
        <input required maxLength={140} className={INPUT} value={form.title} onChange={(e) => set("title")(e.target.value)} />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          Starts (Eastern Time)
          <input required type="datetime-local" className={INPUT} value={form.startsLocal} onChange={(e) => set("startsLocal")(e.target.value)} />
        </label>
        <label className="block text-sm">
          Ends (optional)
          <input type="datetime-local" className={INPUT} value={form.endsLocal} onChange={(e) => set("endsLocal")(e.target.value)} />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          Venue
          <input className={INPUT} value={form.venueName} onChange={(e) => set("venueName")(e.target.value)} />
        </label>
        <label className="block text-sm">
          Address or neighborhood
          <input className={INPUT} value={form.location} onChange={(e) => set("location")(e.target.value)} />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          City
          <input className={INPUT} value={form.city} onChange={(e) => set("city")(e.target.value)} />
        </label>
        <label className="block text-sm">
          Type of event
          <select className={INPUT} value={form.category} onChange={(e) => set("category")(e.target.value)}>
            <option value="">Choose one</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-sm">
        Ticket or info link
        <input required type="url" placeholder="https://" className={INPUT} value={form.url} onChange={(e) => set("url")(e.target.value)} />
      </label>
      <label className="block text-sm">
        Flyer image link (optional)
        <input type="url" placeholder="https://" className={INPUT} value={form.imageUrl} onChange={(e) => set("imageUrl")(e.target.value)} />
      </label>
      <label className="block text-sm">
        What should people know?
        <textarea rows={4} maxLength={2000} className={INPUT} value={form.description} onChange={(e) => set("description")(e.target.value)} />
      </label>
      {/* Hidden from people; bots that fill it are ignored. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Company site
          <input tabIndex={-1} autoComplete="off" value={form.company_site} onChange={(e) => set("company_site")(e.target.value)} />
        </label>
      </div>
      {notice ? <p className="text-sm text-emerald-400" role="status">{notice}</p> : null}
      {error ? <p className="text-sm text-red-300" role="alert">{error}</p> : null}
      <button type="submit" className="dir-btn-primary w-full" disabled={submitting}>
        {submitting ? "Sending…" : "Send event for review"}
      </button>
    </form>
  );
}
