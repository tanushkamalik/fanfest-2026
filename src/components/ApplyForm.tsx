"use client";

import { FormEvent, useState } from "react";
import Reveal from "./Reveal";
import { isValidEmail, isValidPhone } from "@/lib/validation";

const COUNTRIES = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Philippines",
  "Indonesia",
  "Brazil",
  "Other",
];

const NICHES = [
  "Gaming & Esports",
  "Lifestyle & Vlogging",
  "Fashion & Beauty",
  "Food & Cooking",
  "Fitness & Health",
  "Tech & Reviews",
  "Music & Entertainment",
  "Education & How-to",
  "Travel",
  "Art & Design",
  "Comedy & Skits",
  "Other",
];

const PLATFORMS = ["YouTube", "Instagram", "TikTok", "Twitch", "Podcast", "X (Twitter)", "Other"];

const FOLLOWER_RANGES = ["1K – 10K", "10K – 50K", "50K – 100K", "100K – 500K", "500K – 1M", "1M+"];

const VIEW_RANGES = ["Under 1K", "1K – 10K", "10K – 50K", "100K – 500K", "500K+"];

const INTERESTS = [
  "Hosting a Panel or Talk",
  "Meet & Greet Booth",
  "Creator Collaborations",
  "Brand Sponsorship Opportunities",
  "Live Content Challenges",
];

const HEAR_ABOUT = [
  "Instagram",
  "YouTube",
  "TikTok",
  "From another creator",
  "Email / Newsletter",
  "Google Search",
  "Other",
];

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white placeholder:text-muted-2 outline-none transition-colors focus:border-red focus:ring-2 focus:ring-red/20";
const invalidClass = "border-red! ring-2 ring-red/20!";

export default function ApplyForm() {
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [phone, setPhone] = useState("");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [platformError, setPlatformError] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const emailError = emailTouched && email !== "" && !isValidEmail(email);
  const phoneError = phoneTouched && phone !== "" && !isValidPhone(phone);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEmailTouched(true);
    setPhoneTouched(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const platforms = formData.getAll("platform");

    const emailOk = isValidEmail(email);
    const phoneOk = isValidPhone(phone);
    const platformsOk = platforms.length > 0;
    setPlatformError(!platformsOk);

    if (!form.checkValidity() || !emailOk || !phoneOk || !platformsOk) {
      form.reportValidity();
      return;
    }

    setSubmitting(true);
    try {
      const payload = Object.fromEntries(formData.entries());
      payload.platform = JSON.stringify(platforms);
      payload.interest = JSON.stringify(formData.getAll("interest"));

      await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // Non-fatal — the person still sees a confirmation. Swap this for
      // real error handling once you wire up an email/CRM provider.
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-red/30 bg-red/10 px-6 py-10 text-center">
        <p className="text-lg font-semibold text-red mb-1">
          ✅ Application received!
        </p>
        <p className="text-sm text-muted">
          Thanks for applying to FanFest 2026 — we&apos;ll be in touch within
          5–7 business days.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-surface p-6 md:p-10"
    >
      {/* ---------- Personal Information ---------- */}
      <fieldset className="mb-10">
        <legend className="eyebrow border-b border-border pb-3 mb-6 w-full">
          Personal Information
        </legend>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="field-label" htmlFor="firstName">
              First Name <span className="text-red">*</span>
            </label>
            <input id="firstName" name="firstName" required className={inputClass} />
          </div>
          <div>
            <label className="field-label" htmlFor="lastName">
              Last Name <span className="text-red">*</span>
            </label>
            <input id="lastName" name="lastName" required className={inputClass} />
          </div>

          <div>
            <label className="field-label" htmlFor="email">
              Email Address <span className="text-red">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setEmailTouched(true)}
              className={`${inputClass} ${emailError ? invalidClass : ""}`}
              aria-invalid={emailError}
              aria-describedby="emailError"
            />
            {emailError && (
              <p id="emailError" className="text-xs text-red mt-1.5">
                Please enter a valid email address (e.g. name@example.com).
              </p>
            )}
          </div>

          <div>
            <label className="field-label" htmlFor="phone">
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="e.g. +91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onBlur={() => setPhoneTouched(true)}
              className={`${inputClass} ${phoneError ? invalidClass : ""}`}
              aria-invalid={phoneError}
              aria-describedby="phoneError"
            />
            {phoneError && (
              <p id="phoneError" className="text-xs text-red mt-1.5">
                Please enter a valid phone number (7–15 digits, optional +country code).
              </p>
            )}
          </div>

          <div>
            <label className="field-label" htmlFor="country">
              Country <span className="text-red">*</span>
            </label>
            <select id="country" name="country" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select your country
              </option>
              {COUNTRIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="field-label" htmlFor="city">
              City
            </label>
            <input id="city" name="city" className={inputClass} />
          </div>
        </div>
      </fieldset>

      {/* ---------- Creator Profile ---------- */}
      <fieldset className="mb-10">
        <legend className="eyebrow border-b border-border pb-3 mb-6 w-full">
          Creator Profile
        </legend>

        <div className="grid sm:grid-cols-2 gap-5 mb-6">
          <div>
            <label className="field-label" htmlFor="handle">
              Primary Creator Handle / Name <span className="text-red">*</span>
            </label>
            <input id="handle" name="handle" required className={inputClass} />
          </div>
          <div>
            <label className="field-label" htmlFor="niche">
              Content Niche <span className="text-red">*</span>
            </label>
            <select id="niche" name="niche" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select your niche
              </option>
              {NICHES.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-6">
          <label className="field-label">
            Primary Platform(s) <span className="text-red">*</span>
          </label>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {PLATFORMS.map((p) => (
              <label key={p} className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  name="platform"
                  value={p}
                  onChange={() => setPlatformError(false)}
                  className="w-4 h-4 accent-[var(--color-red)]"
                />
                <span className="check-label">{p}</span>
              </label>
            ))}
          </div>
          {platformError && (
            <p className="text-xs text-red mt-2">
              Please select at least one platform.
            </p>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="field-label" htmlFor="followers">
              Total Followers / Subscribers <span className="text-red">*</span>
            </label>
            <select id="followers" name="followers" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select range
              </option>
              {FOLLOWER_RANGES.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="avgViews">
              Average Views per Post
            </label>
            <select id="avgViews" name="avgViews" defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select range
              </option>
              {VIEW_RANGES.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="profileLink">
              Primary Channel / Profile Link <span className="text-red">*</span>
            </label>
            <input
              id="profileLink"
              name="profileLink"
              type="url"
              placeholder="https://youtube.com/@yourchannel"
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="otherLinks">
              Other Social Media Links
            </label>
            <input
              id="otherLinks"
              name="otherLinks"
              placeholder="Paste links separated by commas"
              className={inputClass}
            />
          </div>
        </div>
      </fieldset>

      {/* ---------- Participation Preferences ---------- */}
      <fieldset className="mb-10">
        <legend className="eyebrow border-b border-border pb-3 mb-6 w-full">
          Participation Preferences
        </legend>

        <div className="mb-6">
          <label className="field-label">Interested In (Select all that apply)</label>
          <div className="flex flex-col gap-3">
            {INTERESTS.map((i) => (
              <label key={i} className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  name="interest"
                  value={i}
                  className="w-4 h-4 accent-[var(--color-red)]"
                />
                <span className="check-label">{i}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="field-label" htmlFor="about">
            Tell Us About Yourself &amp; Why You Want to Join <span className="text-red">*</span>
          </label>
          <textarea
            id="about"
            name="about"
            rows={4}
            required
            placeholder="Share a brief intro, what kind of content you create, and why FanFest 2026 excites you…"
            className={inputClass}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="field-label" htmlFor="prevExp">
              Previous Event Experience
            </label>
            <textarea
              id="prevExp"
              name="prevExp"
              rows={2}
              placeholder="Have you attended or participated in fan conventions or creator events before? Tell us about it."
              className={inputClass}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="hearAbout">
              How Did You Hear About FanFest 2026?
            </label>
            <select id="hearAbout" name="hearAbout" defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select one
              </option>
              {HEAR_ABOUT.map((h) => (
                <option key={h}>{h}</option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      {/* ---------- Consent ---------- */}
      <fieldset className="mb-8 flex flex-col gap-4">
        <label className="inline-flex items-start gap-3">
          <input type="checkbox" name="terms" required className="mt-0.5 w-4 h-4 accent-[var(--color-red)]" />
          <span className="check-label">
            I agree to FanFest 2026&apos;s Terms &amp; Conditions and Creator Code of Conduct. *
          </span>
        </label>
        <label className="inline-flex items-start gap-3">
          <input type="checkbox" name="mediaConsent" className="mt-0.5 w-4 h-4 accent-[var(--color-red)]" />
          <span className="check-label">
            I consent to photos and videos of me being used in FanFest marketing materials.
          </span>
        </label>
        <label className="inline-flex items-start gap-3">
          <input type="checkbox" name="updates" className="mt-0.5 w-4 h-4 accent-[var(--color-red)]" />
          <span className="check-label">Keep me updated with FanFest news and future opportunities.</span>
        </label>
      </fieldset>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center rounded-full bg-red px-7 py-4 text-sm font-bold text-white hover:bg-red-dim transition-colors disabled:opacity-60"
      >
        {submitting ? "Submitting…" : "Submit My Application →"}
      </button>
      <p className="text-center text-xs text-muted-2 mt-4">
        Applications close June 30, 2026. We&apos;ll respond within 5–7
        business days. Limited spots available.
      </p>
    </form>
  );
}

export function ApplySection() {
  return (
    <section id="apply" className="form-section py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="eyebrow mb-3">Apply as a Creator</p>
          <h2 className="font-display uppercase text-4xl md:text-6xl mb-4">
            Join the <span className="text-red">Lineup</span>
          </h2>
          <p className="text-muted mb-10">
            Fill in the form below and we&apos;ll review your application
            within 5–7 business days.
          </p>
        </Reveal>
        <Reveal>
          <ApplyForm />
        </Reveal>
      </div>
    </section>
  );
}
