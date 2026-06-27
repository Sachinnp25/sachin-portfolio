import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FiMail, FiMapPin, FiGithub, FiDownload, FiLoader } from "react-icons/fi";
import Reveal from "../components/Reveal";
import MagneticButton from "../components/MagneticButton";
import { PROFILE } from "../constants/data";

// ─────────────────────────────────────────────────────────
// EmailJS setup — create a free account at emailjs.com, then
// replace these three values with your own Service ID, Template ID,
// and Public Key from the EmailJS dashboard.
// ─────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID = "service_wdr1l6m";
const EMAILJS_TEMPLATE_ID = "template_hfzttxp";
const EMAILJS_PUBLIC_KEY = "8nAodgaHlj4WECTqS";

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState({ state: "idle", message: "" });

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ state: "loading", message: "" });

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus({
        state: "success",
        message: "Message sent — I'll get back to you soon.",
      });
      formRef.current.reset();
    } catch {
      setStatus({
        state: "error",
        message: "Something went wrong. Try emailing me directly instead.",
      });
    }
  }

  return (
    <section id="contact" className="py-[130px] border-t border-lineSoft">
      <div className="max-w-[1140px] mx-auto px-8">
        <Reveal className="mb-16 max-w-[640px]">
          <span className="block font-mono text-xs text-blue mb-3.5 tracking-wide">
            06 / CONTACT
          </span>
          <h2 className="font-sora font-bold text-[clamp(28px,4vw,42px)] leading-[1.15]">
            Let&apos;s build
            <br />
            <span className="text-inkFaint">something together.</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-16">
          <Reveal>
            <p className="text-[15.5px] text-inkDim leading-[1.8] mb-[30px] max-w-[380px]">
              Whether it&apos;s an internship, a collaboration, or just a
              question about a project — my inbox is open. I usually reply
              within a day or two.
            </p>

            <div className="flex items-center gap-3.5 mb-[18px]">
              <div className="w-[38px] h-[38px] border border-lineSoft rounded-[10px] flex items-center justify-center text-blue shrink-0">
                <FiMail size={16} />
              </div>
              <a href={`mailto:${PROFILE.email}`} className="text-[14.5px] text-inkDim hover:text-ink transition-colors">
                {PROFILE.email}
              </a>
            </div>

            <div className="flex items-center gap-3.5 mb-[18px]">
              <div className="w-[38px] h-[38px] border border-lineSoft rounded-[10px] flex items-center justify-center text-blue shrink-0">
                <FiMapPin size={16} />
              </div>
              <span className="text-[14.5px] text-inkDim">{PROFILE.location}</span>
            </div>

            <div className="flex items-center gap-3.5 mb-[18px]">
              <div className="w-[38px] h-[38px] border border-lineSoft rounded-[10px] flex items-center justify-center text-blue shrink-0">
                <FiGithub size={16} />
              </div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener"
                className="text-[14.5px] text-inkDim hover:text-ink transition-colors"
              >
                github.com/{PROFILE.name.toLowerCase()}
              </a>
            </div>

            <div className="mt-7">
              <MagneticButton href={PROFILE.resumeUrl} variant="ghost">
                <FiDownload size={15} /> Download resume
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-[18px]">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs text-inkFaint">NAME</label>
                <input
                  type="text"
                  name="user_name"
                  required
                  placeholder="Your name"
                  className="bg-panel border border-lineSoft rounded-[10px] px-4 py-3.5 text-[14.5px] focus:outline-none focus:border-blueDim transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs text-inkFaint">EMAIL</label>
                <input
                  type="email"
                  name="user_email"
                  required
                  placeholder="you@example.com"
                  className="bg-panel border border-lineSoft rounded-[10px] px-4 py-3.5 text-[14.5px] focus:outline-none focus:border-blueDim transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs text-inkFaint">MESSAGE</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about the opportunity or idea..."
                  className="bg-panel border border-lineSoft rounded-[10px] px-4 py-3.5 text-[14.5px] resize-none focus:outline-none focus:border-blueDim transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={status.state === "loading"}
                className="self-start mt-2 bg-ink text-bg px-8 py-[15px] rounded-full text-[14.5px] font-medium flex items-center gap-2.5 hover:-translate-y-0.5 transition-transform disabled:opacity-60 disabled:translate-y-0"
              >
                {status.state === "loading" && (
                  <FiLoader className="animate-spin" size={14} />
                )}
                {status.state === "loading" ? "Sending..." : "Send message"}
              </button>

              <div
                className={`font-mono text-[13px] min-h-[18px] ${
                  status.state === "success"
                    ? "text-[#7FD99B]"
                    : status.state === "error"
                    ? "text-[#E27D7D]"
                    : ""
                }`}
              >
                {status.message}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
