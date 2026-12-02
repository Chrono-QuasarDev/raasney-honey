import { useState, type FormEvent } from "react";
import { MailIcon, MapPinIcon, PhoneIcon } from "../components/Icons";

const SUBJECT_OPTIONS = ["General Inquiry", "Bulk Orders", "Delivery"] as const;

/**
 * Contact Us page with dark Contact Information card and underlined inquiry form.
 */
export default function ContactPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState<string>(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <section
      aria-labelledby="contact-title"
      className="relative w-full max-w-5xl mx-auto px-6 py-10 md:py-14"
    >
      <div className="bg-[var(--surface)] rounded-2xl p-4 sm:p-6 shadow-[0_12px_40px_rgba(32,31,30,0.06)] border border-black/5 grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        {/* Left Dark Info Card */}
        <div className="md:col-span-5 bg-[var(--primary-color)] text-white rounded-xl p-7 flex flex-col justify-between relative overflow-hidden">
          <div>
            <h1 id="contact-title" className="text-xl font-bold tracking-tight">
              Contact Information
            </h1>
            <p className="mt-1.5 text-xs text-white/70">
              Say something to start a live chat!
            </p>
          </div>

          <ul className="my-10 space-y-5 text-xs text-white/90">
            <li className="flex items-center gap-3.5">
              <PhoneIcon className="w-4 h-4 text-white/80 shrink-0" />
              <span>+1012 3456 789</span>
            </li>
            <li className="flex items-center gap-3.5">
              <MailIcon className="w-4 h-4 text-white/80 shrink-0" />
              <span>demo@gmail.com</span>
            </li>
            <li className="flex items-start gap-3.5">
              <MapPinIcon className="w-4 h-4 text-white/80 shrink-0 mt-0.5" />
              <span>
                132 Dartmouth Street Boston, Massachusetts 02156 United States
              </span>
            </li>
          </ul>

          {/* Subtle decorative corner circle */}
          <span
            aria-hidden="true"
            className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-white/[0.06] pointer-events-none"
          />
        </div>

        {/* Right Form */}
        <form
          onSubmit={handleSubmit}
          className="md:col-span-7 py-2 sm:px-3 flex flex-col justify-between gap-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="contact-first-name"
                className="text-[11px] font-medium text-[var(--text-muted)]"
              >
                First Name
              </label>
              <input
                id="contact-first-name"
                name="firstName"
                type="text"
                required
                autoComplete="given-name"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  setSubmitted(false);
                }}
                className="border-b border-black/20 py-1.5 text-sm text-[var(--primary-color)] bg-transparent focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="contact-last-name"
                className="text-[11px] font-medium text-[var(--text-muted)]"
              >
                Last Name
              </label>
              <input
                id="contact-last-name"
                name="lastName"
                type="text"
                required
                autoComplete="family-name"
                placeholder="Mensah"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                  setSubmitted(false);
                }}
                className="border-b border-black/20 py-1.5 text-sm text-[var(--primary-color)] bg-transparent focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="contact-email"
                className="text-[11px] font-medium text-[var(--text-muted)]"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubmitted(false);
                }}
                className="border-b border-black/20 py-1.5 text-sm text-[var(--primary-color)] bg-transparent focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="contact-phone"
                className="text-[11px] font-medium text-[var(--text-muted)]"
              >
                Phone Number
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+233"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setSubmitted(false);
                }}
                className="border-b border-black/20 py-1.5 text-sm text-[var(--primary-color)] bg-transparent focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>
          </div>

          {/* Subject Radio Group */}
          <fieldset>
            <legend className="text-xs font-bold text-[var(--primary-color)] mb-2.5">
              Select Subject?
            </legend>
            <div className="flex flex-wrap gap-5">
              {SUBJECT_OPTIONS.map((option) => (
                <label
                  key={option}
                  className="inline-flex items-center gap-2 text-xs text-[var(--text)] cursor-pointer"
                >
                  <input
                    type="radio"
                    name="subject"
                    value={option}
                    checked={subject === option}
                    onChange={() => setSubject(option)}
                    className="accent-[var(--primary-color)]"
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Message */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="contact-message"
              className="text-[11px] font-medium text-[var(--text-muted)]"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={2}
              required
              placeholder="Write your message..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setSubmitted(false);
              }}
              className="border-b border-black/20 py-1.5 text-sm text-[var(--primary-color)] bg-transparent resize-y focus:outline-none focus:border-[var(--primary-color)]"
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <p
              role="status"
              aria-live="polite"
              className="text-xs font-medium text-emerald-700"
            >
              {submitted ? "Message sent! We will get back to you shortly." : ""}
            </p>
            <button
              type="submit"
              className="px-7 py-2.5 rounded-full bg-[var(--primary-color)] text-white text-xs font-semibold hover:opacity-90 transition-opacity shrink-0"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
