import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
  XCircle,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import Reveal from "@/motion/Reveal";
import TextReveal from "@/motion/TextReveal";
import ThemedOnee, { type ThemedOneeAnimation } from "@/components/ui/ThemedOnee";

const ContactSection = () => {
  const reducedMotion = useReducedMotion();
  const companionRef = useRef<HTMLButtonElement>(null);
  const typingTimerRef = useRef<number | null>(null);
  const playfulTimerRef = useRef<number | null>(null);
  const [formStatus, setFormStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [focusedField, setFocusedField] = useState<"name" | "email" | "message" | null>(
    null
  );
  const [nameValue, setNameValue] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [messageValue, setMessageValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hoverSend, setHoverSend] = useState(false);
  const [playfulBurst, setPlayfulBurst] = useState(false);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current !== null) {
        window.clearTimeout(typingTimerRef.current);
      }
      if (playfulTimerRef.current !== null) {
        window.clearTimeout(playfulTimerRef.current);
      }
    };
  }, []);

  const triggerPlayfulTap = () => {
    setPlayfulBurst(true);
    if (playfulTimerRef.current !== null) {
      window.clearTimeout(playfulTimerRef.current);
    }
    playfulTimerRef.current = window.setTimeout(() => {
      playfulTimerRef.current = null;
      setPlayfulBurst(false);
    }, 2000);
  };

  const markTyping = () => {
    setIsTyping(true);
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
    }
    typingTimerRef.current = window.setTimeout(() => {
      typingTimerRef.current = null;
      setIsTyping(false);
    }, 900);
  };

  const trimmedName = nameValue.trim();
  const trimmedEmail = emailValue.trim();
  const trimmedMessage = messageValue.trim();
  const firstName = trimmedName.split(/\s+/)[0] ?? "";
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
  const hasAnyInput =
    trimmedName.length > 0 || trimmedEmail.length > 0 || trimmedMessage.length > 0;
  const isFormReady =
    trimmedName.length > 0 && isValidEmail && trimmedMessage.length > 0;
  const showSendHype = hoverSend && isFormReady;

  const companionAnimation: ThemedOneeAnimation =
    formStatus === "loading"
      ? "working"
      : formStatus === "success"
        ? "celebrate"
        : formStatus === "error"
          ? "alert"
          : showSendHype
            ? "hyped"
            : hoverSend && hasAnyInput
              ? "curious"
              : focusedField === "name"
                ? trimmedName.length > 0
                  ? "happy"
                  : "listening"
                : focusedField === "email"
                  ? isValidEmail
                    ? "proud"
                    : trimmedEmail.length > 0
                      ? "curious"
                      : "listening"
                  : focusedField === "message"
                    ? isTyping && trimmedMessage.length > 0
                      ? "working"
                      : "thinking"
                    : playfulBurst
                      ? "playful"
                      : isFormReady
                        ? "happy"
                        : hasAnyInput
                          ? "curious"
                          : "natural";

  const companionCaption =
    formStatus === "loading"
      ? "Delivering message..."
      : formStatus === "success"
        ? "Message delivered!"
        : formStatus === "error"
          ? "Something needs a look."
          : showSendHype
            ? `Ooh, a new message from ${firstName}?! Hit send!`
            : hoverSend && hasAnyInput
              ? "Almost there — finish filling out the form!"
              : focusedField === "name"
                ? firstName
                  ? `Nice to meet you, ${firstName}!`
                  : "Listening for your name..."
                : focusedField === "email"
                  ? isValidEmail
                    ? "Looks like a great email!"
                    : trimmedEmail.length > 0
                      ? "Checking reply address..."
                      : "Listening for your email..."
                  : focusedField === "message"
                    ? isTyping && trimmedMessage.length > 0
                      ? "Taking notes..."
                      : trimmedMessage.length > 0
                        ? "Love where this is going..."
                        : "Reading your note..."
                    : playfulBurst
                      ? "Always ready to collaborate."
                      : isFormReady
                        ? "All filled out — ready to send!"
                        : hasAnyInput
                          ? "Finish the note whenever you're ready..."
                          : "Say hello or drop a project idea";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const formspreeId = import.meta.env.VITE_FORMSPREE_ID;

    if (!formspreeId) {
      setFormStatus("error");
      setErrorMsg(
        `Form endpoint is not configured. Please email ${profile.email} directly.`
      );
      return;
    }

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setFormStatus("success");
        setHoverSend(false);
        setNameValue("");
        setEmailValue("");
        setMessageValue("");
        form.reset();
        setTimeout(() => setFormStatus("idle"), 6000);
      } else {
        setFormStatus("error");
        setErrorMsg("Submission failed. Please verify your inputs or email directly.");
        setTimeout(() => setFormStatus("idle"), 6000);
      }
    } catch {
      setFormStatus("error");
      setErrorMsg("Network error while sending message. Please try again.");
      setTimeout(() => setFormStatus("idle"), 6000);
    }
  };

  return (
    <section id="contact" className="editorial-section bg-[var(--color-bg)]">
      <div className="editorial-container">
        <div className="editorial-grid items-start gap-y-12">
          {/* Left Column — Editorial Heading & Direct Channels */}
          <TextReveal className="col-span-4 md:col-span-4 lg:col-span-5 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="font-mono text-xs text-[var(--color-accent-text)]">
                  07
                </span>
                <span
                  className="h-px w-6 bg-[var(--color-border)]"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                  Contact
                </span>
              </div>
              <h2 className="type-section text-[var(--color-text)]">
                Have an interesting problem? Let's build something.
              </h2>
            </div>

            <p className="text-base text-[var(--color-text-secondary)] leading-relaxed">
              Open to full-stack engineering, cloud security, and internship opportunities.
            </p>

            {/* Direct Links */}
            <dl className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] mt-2">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)] inline-flex items-center gap-2">
                  <Mail size={14} className="text-[var(--color-accent-text)]" />
                  <span>Email</span>
                </dt>
                <dd>
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-mono text-xs sm:text-sm text-[var(--color-text)] hover:text-[var(--color-accent-text)] transition-colors inline-flex items-center gap-1"
                  >
                    <span>{profile.email}</span>
                    <ArrowUpRight size={13} />
                  </a>
                </dd>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                  GitHub
                </dt>
                <dd>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs sm:text-sm text-[var(--color-text)] hover:text-[var(--color-accent-text)] transition-colors inline-flex items-center gap-1"
                  >
                    <span>github.com/priyanshu-x</span>
                    <ArrowUpRight size={13} />
                  </a>
                </dd>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                  LinkedIn
                </dt>
                <dd>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs sm:text-sm text-[var(--color-text)] hover:text-[var(--color-accent-text)] transition-colors inline-flex items-center gap-1"
                  >
                    <span>linkedin.com/in/priyanshu-x</span>
                    <ArrowUpRight size={13} />
                  </a>
                </dd>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)] inline-flex items-center gap-2">
                  <MapPin size={14} />
                  <span>Location</span>
                </dt>
                <dd className="font-mono text-xs sm:text-sm text-[var(--color-text-secondary)]">
                  {profile.location}
                </dd>
              </div>
            </dl>
          </TextReveal>

          {/* Right Column — Accessible Formspree Form */}
          <Reveal delayMs={90} className="col-span-4 md:col-span-4 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 flex flex-col gap-5"
            >
              {/* Interactive Onee Companion Header */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--color-border)]">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                    Direct Message
                  </span>
                  <p className="text-xs sm:text-sm font-mono text-[var(--color-text-secondary)] truncate mt-0.5">
                    {companionCaption}
                  </p>
                </div>

                <motion.button
                  ref={companionRef}
                  type="button"
                  onClick={triggerPlayfulTap}
                  data-contact-companion
                  data-mood={companionAnimation}
                  title="Interact with Onee companion"
                  aria-label="Interact with Onee companion"
                  animate={
                    showSendHype && !reducedMotion
                      ? { scale: 1.14, y: [0, -5, 0, -3, 0], rotate: [0, -5, 5, -3, 0] }
                      : { scale: showSendHype ? 1.06 : 1, y: 0, rotate: 0 }
                  }
                  transition={
                    showSendHype && !reducedMotion
                      ? { duration: 0.75, repeat: Infinity, ease: "easeInOut" }
                      : { type: "spring", stiffness: 300, damping: 20 }
                  }
                  className={`shrink-0 inline-flex items-center justify-center rounded-[var(--radius-control)] border bg-[var(--color-bg)] px-2 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                    showSendHype
                      ? "border-[var(--color-accent)] shadow-sm"
                      : "border-[var(--color-border)] hover:border-[var(--color-border-hover)]"
                  }`}
                >
                  <ThemedOnee size={54} animation={companionAnimation} />
                </motion.button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-xs text-[var(--color-text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={nameValue}
                    onChange={(e) => {
                      setNameValue(e.target.value);
                      markTyping();
                    }}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField((prev) => (prev === "name" ? null : prev))}
                    className="h-11 px-3.5 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-bg)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-xs text-[var(--color-text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="you@domain.com"
                    value={emailValue}
                    onChange={(e) => {
                      setEmailValue(e.target.value);
                      markTyping();
                    }}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField((prev) => (prev === "email" ? null : prev))}
                    className="h-11 px-3.5 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-bg)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-xs text-[var(--color-text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Share context about your project, team, or role..."
                  value={messageValue}
                  onChange={(e) => {
                    setMessageValue(e.target.value);
                    markTyping();
                  }}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField((prev) => (prev === "message" ? null : prev))}
                  className="p-3.5 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-bg)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] transition-colors resize-y min-h-[120px]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={formStatus === "loading"}
                  onMouseEnter={() => setHoverSend(true)}
                  onMouseLeave={() => setHoverSend(false)}
                  onFocus={() => setHoverSend(true)}
                  onBlur={() => setHoverSend(false)}
                  className="inline-flex h-11 items-center gap-2 px-5 rounded-[var(--radius-control)] bg-[var(--color-accent)] text-[var(--color-accent-contrast)] text-sm font-semibold hover:bg-[var(--color-accent-hover)] transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                >
                  {formStatus === "loading" ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={14} />
                    </>
                  )}
                </button>

                <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                  Delivered via Formspree
                </span>
              </div>

              {formStatus === "success" && (
                <div
                  role="status"
                  className="flex items-center gap-2 text-sm text-[var(--color-success)] font-mono pt-1"
                >
                  <CheckCircle2 size={16} />
                  <span>Message sent. I will get back to you shortly.</span>
                </div>
              )}

              {formStatus === "error" && (
                <div
                  role="alert"
                  className="flex items-center gap-2 text-sm text-[var(--color-danger)] font-mono pt-1"
                >
                  <XCircle size={16} />
                  <span>{errorMsg || "Unable to send message. Please try again."}</span>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
