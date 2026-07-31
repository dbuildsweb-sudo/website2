"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Reveal from "./Reveal";
import { CheckMark } from "./Botanicals";
import { bookingServices, budgets, meetingModes, site } from "@/lib/site";

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
];
const STEPS = ["Service", "Date", "Details", "Confirm"];

const EMPTY_FIELDS = {
  name: "",
  email: "",
  phone: "",
  eventDate: "",
  budget: "",
  venue: "",
  meeting: meetingModes[0],
  notes: "",
};

type Fields = typeof EMPTY_FIELDS;

const sameDay = (a: Date | null, b: Date | null) =>
  !!a &&
  !!b &&
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const fmtDate = (d: Date) =>
  `${DAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;

export default function Booking() {
  const [step, setStep] = useState(1);
  const [service, setService] = useState("");
  const [selDate, setSelDate] = useState<Date | null>(null);
  const [selTime, setSelTime] = useState("");
  const [fields, setFields] = useState<Fields>(EMPTY_FIELDS);
  const [consent, setConsent] = useState(false);
  const [stepError, setStepError] = useState("");
  const [badFields, setBadFields] = useState<Record<string, boolean>>({});
  const [sending, setSending] = useState(false);

  // Dates are resolved after mount so server and client never disagree.
  const [today, setToday] = useState<Date | null>(null);
  const [view, setView] = useState<Date | null>(null);
  const startView = useRef<Date | null>(null);

  useEffect(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    const max = new Date(t.getFullYear(), t.getMonth() + 4, 0);

    const bookableIn = (y: number, m: number) => {
      const last = new Date(y, m + 1, 0).getDate();
      let n = 0;
      for (let i = 1; i <= last; i++) {
        const d = new Date(y, m, i);
        const dow = d.getDay();
        if (dow >= 1 && dow <= 5 && d >= t && d <= max) n++;
      }
      return n;
    };

    // Open on next month when the current one is nearly spent, so the first
    // view is never a grid of greyed-out days.
    const first =
      bookableIn(t.getFullYear(), t.getMonth()) >= 3
        ? new Date(t.getFullYear(), t.getMonth(), 1)
        : new Date(t.getFullYear(), t.getMonth() + 1, 1);

    startView.current = first;
    setToday(t);
    setView(first);
  }, []);

  const maxDate = useMemo(
    () =>
      today ? new Date(today.getFullYear(), today.getMonth() + 4, 0) : null,
    [today],
  );

  const isBookable = (d: Date) => {
    if (!today || !maxDate) return false;
    const dow = d.getDay();
    return dow >= 1 && dow <= 5 && d >= today && d <= maxDate;
  };

  const cells = useMemo(() => {
    if (!view) return [];
    const lead = new Date(view.getFullYear(), view.getMonth(), 1).getDay();
    const total = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const out: Array<Date | null> = Array(lead).fill(null);
    for (let d = 1; d <= total; d++) {
      out.push(new Date(view.getFullYear(), view.getMonth(), d));
    }
    return out;
  }, [view]);

  const atFirstMonth =
    !!view && !!today && view.getFullYear() === today.getFullYear() && view.getMonth() === today.getMonth();
  const atLastMonth =
    !!view && !!maxDate && view.getFullYear() === maxDate.getFullYear() && view.getMonth() === maxDate.getMonth();

  const setField = (k: keyof Fields, v: string) => {
    setFields((f) => ({ ...f, [k]: v }));
    setBadFields((b) => ({ ...b, [k]: false }));
  };

  function validate(n: number): boolean {
    if (n === 1) {
      if (!service) {
        setStepError("Please choose a service to continue.");
        return false;
      }
    }
    if (n === 2) {
      if (!selDate || !selTime) {
        setStepError("Please select both a date and a time.");
        return false;
      }
    }
    if (n === 3) {
      const bad: Record<string, boolean> = {
        name: fields.name.trim().length < 2,
        email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim()),
        phone: fields.phone.replace(/\D/g, "").length < 7,
      };
      setBadFields(bad);
      if (Object.values(bad).some(Boolean)) {
        setStepError("Please correct the highlighted fields.");
        return false;
      }
    }
    if (n === 4 && !consent) {
      setStepError("Please confirm we may contact you about this request.");
      return false;
    }
    setStepError("");
    return true;
  }

  function goTo(n: number) {
    setStep(n);
    setStepError("");
    // Panes differ a lot in height — realign the panel under the fixed header.
    requestAnimationFrame(() => {
      const el = document.getElementById("booking-shell");
      if (!el) return;
      const target = el.getBoundingClientRect().top + window.scrollY - 110;
      if (Math.abs(window.scrollY - target) > 40) {
        window.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
      }
    });
  }

  const summaryRows = useMemo(
    () =>
      [
        ["Service", service],
        ["Consultation", selDate ? `${fmtDate(selDate)}${selTime ? ` · ${selTime}` : ""}` : ""],
        ["Held", fields.meeting],
        ["Name", fields.name.trim()],
        ["Email", fields.email.trim()],
        ["Phone", fields.phone.trim()],
        [
          "Event date",
          fields.eventDate
            ? new Date(`${fields.eventDate}T00:00:00`).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })
            : "",
        ],
        ["Budget", fields.budget],
        ["Venue / area", fields.venue.trim()],
        ["Notes", fields.notes.trim()],
      ].filter(([, v]) => v),
    [service, selDate, selTime, fields],
  );

  async function submit() {
    if (!validate(4)) return;
    setSending(true);
    setStepError("");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service,
          date: selDate ? fmtDate(selDate) : "",
          time: selTime,
          ...fields,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      goTo(5);
    } catch {
      setStepError(
        `We couldn't send that automatically. Please call the studio at ${site.phone.display} and we'll take the booking by phone.`,
      );
    } finally {
      setSending(false);
    }
  }

  function reset() {
    setService("");
    setSelDate(null);
    setSelTime("");
    setFields(EMPTY_FIELDS);
    setConsent(false);
    setBadFields({});
    setStepError("");
    if (startView.current) setView(startView.current);
    goTo(1);
  }

  const summaryList = (
    <dl className="summary">
      {summaryRows.map(([k, v]) => (
        <div className="summary-row" key={k as string}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <section className="section section-tint" id="booking">
      <div className="wrap">
        <div className="head center">
          <Reveal as="p" className="eyebrow center">
            Booking
          </Reveal>
          <Reveal as="h2" delay={1}>
            Reserve a consultation.
          </Reveal>
          <Reveal as="p" className="lede" delay={2}>
            Choose a service, pick a weekday and time that suits you, and tell
            us a little about what you have in mind. We confirm every request
            personally within one business day.
          </Reveal>
        </div>

        <Reveal className="booking-shell" delay={1} id="booking-shell">
          <aside className="booking-aside">
            <div>
              <h3>Let&rsquo;s begin with a conversation.</h3>
              <p>
                No obligation, no deposit taken at booking. Consultations run
                about forty-five minutes and can be held at the Highland Road
                studio, by phone, or on site for installation work.
              </p>
            </div>
            <div className="aside-facts">
              <div className="aside-fact">
                <span>Studio</span>
                <strong>
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.region}{" "}
                  {site.address.postalCode}
                </strong>
              </div>
              <div className="aside-fact">
                <span>Telephone</span>
                <strong>
                  <a href={site.phone.href}>{site.phone.display}</a>
                </strong>
              </div>
              <div className="aside-fact">
                <span>Consultation Hours</span>
                <strong>Monday – Friday, 9:00 AM – 5:00 PM</strong>
              </div>
              <div className="aside-fact">
                <span>Prefer to talk now?</span>
                <strong>
                  <a href={site.phone.href}>Call the studio directly</a>
                </strong>
              </div>
            </div>
          </aside>

          <div className="booking-main">
            {step < 5 && (
              <div className="progress" aria-hidden="true">
                {STEPS.map((label, i) => {
                  const n = i + 1;
                  return (
                    <div
                      key={label}
                      className={`progress-step${step === n ? " active" : ""}${step > n ? " done" : ""}`}
                    >
                      0{n} · {label}
                    </div>
                  );
                })}
              </div>
            )}

            <form
              onSubmit={(e) => e.preventDefault()}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  (e.target as HTMLElement).tagName !== "TEXTAREA"
                ) {
                  e.preventDefault();
                  if (step < 4) {
                    if (validate(step)) goTo(step + 1);
                  } else if (step === 4) {
                    void submit();
                  }
                }
              }}
            >
              {/* STEP 1 — service */}
              <div
                className={`pane${step === 1 ? " active" : ""}`}
                role="group"
                aria-label="Step 1: choose a service"
              >
                <h4>What can we help you with?</h4>
                <div className="opt-grid">
                  {bookingServices.map((s) => (
                    <label className="opt" key={s.value}>
                      <input
                        type="radio"
                        name="service"
                        value={s.value}
                        checked={service === s.value}
                        onChange={() => {
                          setService(s.value);
                          setStepError("");
                        }}
                      />
                      <span className="opt-dot" />
                      <span className="opt-body">
                        <strong>{s.value}</strong>
                        <small>{s.note}</small>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* STEP 2 — date & time */}
              <div
                className={`pane${step === 2 ? " active" : ""}`}
                role="group"
                aria-label="Step 2: choose a date and time"
              >
                <h4>Choose a date &amp; time</h4>

                <div className="cal-head">
                  <div className="cal-month">
                    {view ? `${MONTHS[view.getMonth()]} ${view.getFullYear()}` : "—"}
                  </div>
                  <div className="cal-nav">
                    <button
                      type="button"
                      aria-label="Previous month"
                      disabled={!view || atFirstMonth}
                      onClick={() =>
                        view &&
                        setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))
                      }
                    >
                      &#8592;
                    </button>
                    <button
                      type="button"
                      aria-label="Next month"
                      disabled={!view || atLastMonth}
                      onClick={() =>
                        view &&
                        setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))
                      }
                    >
                      &#8594;
                    </button>
                  </div>
                </div>

                <div className="cal-dow" aria-hidden="true">
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                    <div key={d}>{d}</div>
                  ))}
                </div>

                <div className="cal-grid" role="grid" aria-label="Available consultation dates">
                  {cells.map((d, i) => {
                    if (!d) return <div className="cal-cell" key={`b${i}`} aria-hidden="true" />;
                    const open = isBookable(d);
                    const classes = [
                      "cal-cell",
                      open ? "avail" : "off",
                      sameDay(d, today) ? "today" : "",
                      sameDay(d, selDate) ? "sel" : "",
                    ]
                      .filter(Boolean)
                      .join(" ");
                    return (
                      <button
                        type="button"
                        key={d.toISOString()}
                        className={classes}
                        disabled={!open}
                        aria-label={open ? fmtDate(d) : `${fmtDate(d)} — unavailable`}
                        aria-pressed={sameDay(d, selDate)}
                        onClick={() => {
                          setSelDate(d);
                          setSelTime("");
                          setStepError("");
                        }}
                      >
                        {d.getDate()}
                      </button>
                    );
                  })}
                </div>

                <p className="cal-legend">
                  Consultations are held Monday through Friday. Weekend and
                  evening appointments can be arranged by phone.
                </p>

                <div className="slots-wrap">
                  <h5>
                    {selDate
                      ? `Available times · ${MONTHS[selDate.getMonth()]} ${selDate.getDate()}`
                      : "Available times"}
                  </h5>
                  {!selDate ? (
                    <p className="slots-empty">Select a date to see available times.</p>
                  ) : (
                    <div className="slots">
                      {SLOTS.map((t) => (
                        <button
                          type="button"
                          key={t}
                          className={`slot${selTime === t ? " sel" : ""}`}
                          aria-pressed={selTime === t}
                          onClick={() => {
                            setSelTime(t);
                            setStepError("");
                          }}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* STEP 3 — details */}
              <div
                className={`pane${step === 3 ? " active" : ""}`}
                role="group"
                aria-label="Step 3: your details"
              >
                <h4>Your details</h4>
                <div className="fields">
                  <div className={`field${badFields.name ? " err" : ""}`}>
                    <label htmlFor="f-name">
                      Full name <span className="req">*</span>
                    </label>
                    <input
                      id="f-name"
                      type="text"
                      autoComplete="name"
                      value={fields.name}
                      onChange={(e) => setField("name", e.target.value)}
                    />
                    <span className="msg">Please enter your name.</span>
                  </div>

                  <div className={`field${badFields.phone ? " err" : ""}`}>
                    <label htmlFor="f-phone">
                      Phone <span className="req">*</span>
                    </label>
                    <input
                      id="f-phone"
                      type="tel"
                      autoComplete="tel"
                      value={fields.phone}
                      onChange={(e) => setField("phone", e.target.value)}
                    />
                    <span className="msg">
                      Please enter a phone number we can reach you on.
                    </span>
                  </div>

                  <div className={`field full${badFields.email ? " err" : ""}`}>
                    <label htmlFor="f-email">
                      Email <span className="req">*</span>
                    </label>
                    <input
                      id="f-email"
                      type="email"
                      autoComplete="email"
                      value={fields.email}
                      onChange={(e) => setField("email", e.target.value)}
                    />
                    <span className="msg">Please enter a valid email address.</span>
                  </div>

                  <div className="field">
                    <label htmlFor="f-date">Date of your event</label>
                    <input
                      id="f-date"
                      type="date"
                      value={fields.eventDate}
                      onChange={(e) => setField("eventDate", e.target.value)}
                    />
                    <span className="msg" />
                  </div>

                  <div className="field">
                    <label htmlFor="f-budget">Approximate budget</label>
                    <select
                      id="f-budget"
                      value={fields.budget}
                      onChange={(e) => setField("budget", e.target.value)}
                    >
                      <option value="">Prefer to discuss</option>
                      {budgets.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                    <span className="msg" />
                  </div>

                  <div className="field">
                    <label htmlFor="f-where">Venue or delivery area</label>
                    <input
                      id="f-where"
                      type="text"
                      placeholder="e.g. Highland Road, Prairieville, White Oak Plantation"
                      value={fields.venue}
                      onChange={(e) => setField("venue", e.target.value)}
                    />
                    <span className="msg" />
                  </div>

                  <div className="field">
                    <label htmlFor="f-how">Meet by</label>
                    <select
                      id="f-how"
                      value={fields.meeting}
                      onChange={(e) => setField("meeting", e.target.value)}
                    >
                      {meetingModes.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                    <span className="msg" />
                  </div>

                  <div className="field full">
                    <label htmlFor="f-notes">Tell us about the commission</label>
                    <textarea
                      id="f-notes"
                      placeholder="Colors you're drawn to, the room or venue, guest count, flowers you love or would rather avoid — anything helps."
                      value={fields.notes}
                      onChange={(e) => setField("notes", e.target.value)}
                    />
                    <span className="msg" />
                  </div>
                </div>
              </div>

              {/* STEP 4 — review */}
              <div
                className={`pane${step === 4 ? " active" : ""}`}
                role="group"
                aria-label="Step 4: review and confirm"
              >
                <h4>Review your request</h4>
                {summaryList}
                <label className="consent">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      setStepError("");
                    }}
                  />
                  <span>
                    I&rsquo;d like {site.shortName} to contact me by phone or
                    email about this consultation request.
                  </span>
                </label>
                <p className="form-note">
                  Submitting sends your request to the studio. It is not a
                  confirmed appointment until we reply — you&rsquo;ll hear from
                  us within one business day.
                </p>
              </div>

              {/* STEP 5 — done */}
              <div
                className={`pane${step === 5 ? " active" : ""}`}
                role="status"
                aria-live="polite"
              >
                <div className="done">
                  <CheckMark />
                  <h3>Your request is on its way.</h3>
                  <p className="muted">
                    Thank you — we&rsquo;ve received the details below and will
                    confirm your consultation within one business day. If your
                    date is urgent, please call the studio at{" "}
                    <a href={site.phone.href} style={{ borderBottom: "1px solid var(--line)" }}>
                      {site.phone.display}
                    </a>
                    .
                  </p>
                  {summaryList}
                  <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
                    Book another consultation
                  </button>
                </div>
              </div>

              {stepError && <div className="form-error on">{stepError}</div>}

              <p className="nojs-note">
                Online booking needs JavaScript enabled. To reserve a
                consultation right now, please call the studio at{" "}
                <a href={site.phone.href} style={{ borderBottom: "1px solid var(--line)" }}>
                  {site.phone.display}
                </a>
                , Monday through Friday, 9:00 AM – 5:00 PM.
              </p>

              {step < 5 && (
                <div className="form-nav">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ visibility: step > 1 ? "visible" : "hidden" }}
                    onClick={() => step > 1 && goTo(step - 1)}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    className="btn"
                    disabled={sending}
                    onClick={() => {
                      if (step < 4) {
                        if (validate(step)) goTo(step + 1);
                      } else {
                        void submit();
                      }
                    }}
                  >
                    {sending ? "Sending…" : step === 4 ? "Send Request" : "Continue"}
                  </button>
                </div>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
