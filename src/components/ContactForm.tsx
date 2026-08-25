import { useState } from "react";

interface ContactFormProps {
  toEmail: string;
}

const eventTypes = [
  "Wedding",
  "Reception",
  "Engagement",
  "Corporate Event",
  "Social Celebration",
  "Other",
];

type Values = {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  date: string;
  guests: string;
  message: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Accepts +country code, spaces, hyphens; requires at least 7 digits overall.
const PHONE_RE = /^[+\d][\d\s-]{6,}$/;

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter a phone number.";
  } else if (!PHONE_RE.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  return errors;
}

export default function ContactForm({ toEmail }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">(
    "idle"
  );
  const [errors, setErrors] = useState<Errors>({});
  const [values, setValues] = useState<Values>({
    name: "",
    phone: "",
    email: "",
    eventType: eventTypes[0],
    date: "",
    guests: "",
    message: "",
  });

  const update =
    (field: keyof Values) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      // Clear a field's error as soon as the person starts correcting it.
      setErrors((err) => (err[field] ? { ...err, [field]: undefined } : err));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (status === "submitting") return; // guards against double-submit

    const fieldErrors = validate(values);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrors({});

    try {
      // NOTE: This is a static-site fallback (mailto) so the enquiry form
      // works with zero backend. Before launch, replace this block with a
      // real form handler — e.g. Formspree, Getform, or a small serverless
      // function — POSTing `values` as JSON instead of building a mailto
      // link. The validation and success/error states above are written
      // to work unchanged with either approach.
      const subject = encodeURIComponent(
        `Enquiry: ${values.eventType} — ${values.name || "New enquiry"}`
      );
      const body = encodeURIComponent(
        `Name: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\nEvent type: ${values.eventType}\nPreferred date: ${values.date}\nApprox. guests: ${values.guests}\n\nMessage:\n${values.message}`
      );
      window.location.href = `mailto:${toEmail}?subject=${subject}&body=${body}`;
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="form-success" role="status">
        <p className="form-success-heading">Your email client should now be open.</p>
        <p className="form-success-body">
          If it didn't, write to us directly at{" "}
          <a href={`mailto:${toEmail}`}>{toEmail}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="field-row">
        <label className="field">
          <span>Name</span>
          <input
            type="text"
            required
            value={values.name}
            onChange={update("name")}
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "err-name" : undefined}
          />
          {errors.name && (
            <em id="err-name" className="field-error" role="alert">
              {errors.name}
            </em>
          )}
        </label>
        <label className="field">
          <span>Phone</span>
          <input
            type="tel"
            required
            value={values.phone}
            onChange={update("phone")}
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "err-phone" : undefined}
          />
          {errors.phone && (
            <em id="err-phone" className="field-error" role="alert">
              {errors.phone}
            </em>
          )}
        </label>
      </div>

      <div className="field-row">
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            required
            value={values.email}
            onChange={update("email")}
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
          />
          {errors.email && (
            <em id="err-email" className="field-error" role="alert">
              {errors.email}
            </em>
          )}
        </label>
        <label className="field">
          <span>Event Type</span>
          <select value={values.eventType} onChange={update("eventType")}>
            {eventTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="field-row">
        <label className="field">
          <span>Preferred Date</span>
          <input type="date" value={values.date} onChange={update("date")} />
        </label>
        <label className="field">
          <span>Approximate Guest Count</span>
          <input
            type="number"
            min="0"
            inputMode="numeric"
            value={values.guests}
            onChange={update("guests")}
          />
        </label>
      </div>

      <label className="field field-full">
        <span>Message</span>
        <textarea rows={5} value={values.message} onChange={update("message")} />
      </label>

      {status === "error" && Object.keys(errors).length > 0 && (
        <p className="form-error-summary" role="alert">
          Please check the highlighted fields above before sending.
        </p>
      )}

      <button
        type="submit"
        className="form-submit"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending…" : "Send Enquiry"}
      </button>

      <style>{`
        .enquiry-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .field-row {
          display: grid;
          gap: 1.5rem;
        }

        @media (min-width: 640px) {
          .field-row {
            grid-template-columns: 1fr 1fr;
          }
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .field span {
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-navy-700);
        }

        .field input,
        .field select,
        .field textarea {
          font-family: var(--font-body);
          font-size: 1rem;
          color: var(--color-navy-900);
          background-color: transparent;
          border: none;
          border-bottom: 1px solid var(--color-stone-400);
          padding: 0.6rem 0.1rem;
          border-radius: 0;
        }

        .field input:focus,
        .field select:focus,
        .field textarea:focus {
          outline: none;
          border-color: var(--color-gold-500);
        }

        .field input[aria-invalid="true"],
        .field select[aria-invalid="true"] {
          border-color: var(--color-error-500);
        }

        .field-error {
          font-style: normal;
          font-size: 0.8125rem;
          color: var(--color-error-500);
        }

        .field-full {
          width: 100%;
        }

        .form-error-summary {
          margin: 0;
          font-size: 0.875rem;
          color: var(--color-error-500);
        }

        .form-submit {
          align-self: flex-start;
          margin-top: 0.5rem;
          background-color: var(--color-navy-900);
          color: var(--color-stone-50);
          border: none;
          padding: 0.95rem 2rem;
          font-size: 0.9375rem;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.3s ease, opacity 0.3s ease;
        }

        .form-submit:hover:not(:disabled) {
          background-color: var(--color-gold-500);
          color: var(--color-navy-950);
        }

        .form-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .form-success {
          padding: 2rem 0;
        }

        .form-success-heading {
          font-family: var(--font-display);
          font-size: 1.375rem;
          color: var(--color-navy-900);
        }

        .form-success-body {
          margin-top: 0.75rem;
          color: var(--color-navy-700);
        }

        .form-success-body a {
          color: var(--color-gold-500);
        }
      `}</style>
    </form>
  );
}
