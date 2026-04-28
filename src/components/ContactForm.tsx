"use client";

import { useRef, useState } from "react";
import SuccessModal from "@/components/home/SuccessModal";

declare global {
  interface Window {
    emailjs?: {
      init: (opts: { publicKey: string }) => void;
      send: (
        serviceId: string,
        templateId: string,
        params: Record<string, string>,
      ) => Promise<unknown>;
    };
  }
}

const SERVICE_ID = "service_z7xt8qz";
const TEMPLATE_ID = "template_ezum70a";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

let initialized = false;
function ensureInit() {
  if (initialized || typeof window === "undefined" || !window.emailjs) return;
  window.emailjs.init({ publicKey: PUBLIC_KEY });
  initialized = true;
}

export default function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  function startCooldown(seconds: number) {
    setCooldown(seconds);
    const timer = setInterval(() => {
      setCooldown((c) => {
        if (c <= 1) {
          clearInterval(timer);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
  }

  async function onSubmit() {
    ensureInit();

    const params = {
      from_name: nameRef.current?.value.trim() ?? "",
      mobile: phoneRef.current?.value.trim() ?? "",
      user_email: emailRef.current?.value.trim() ?? "",
      subject: subjectRef.current?.value.trim() ?? "",
      message: messageRef.current?.value.trim() ?? "",
    };

    if (!params.from_name || !params.mobile || !params.message) {
      alert("Please fill in all required fields (Name, Mobile, and Message).");
      return;
    }
    if (!/^[0-9]{10}$/.test(params.mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (params.user_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(params.user_email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!window.emailjs) {
      alert("Email service is still loading. Please try again in a moment.");
      return;
    }

    setSubmitting(true);
    try {
      await window.emailjs.send(SERVICE_ID, TEMPLATE_ID, params);
      setModalMessage(
        `Thank you ${params.from_name}! Your message regarding "${params.subject}" has been sent successfully.`,
      );
      setModalOpen(true);
      [nameRef, phoneRef, emailRef, messageRef].forEach((r) => {
        if (r.current) r.current.value = "";
      });
      startCooldown(60);
    } catch (err) {
      alert("Failed to send message. Please check your internet connection and try again.");
      console.error("EmailJS error:", err);
    } finally {
      setSubmitting(false);
    }
  }

  const buttonText = submitting
    ? "Sending..."
    : cooldown > 0
      ? `Please wait ${cooldown}s...`
      : null;

  return (
    <>
      <div className="contact-form-wrap">
        <h3>Send Us a Message</h3>

        <div className="cf-row">
          <div className="cf-group">
            <label>Your Name *</label>
            <input ref={nameRef} type="text" placeholder="Full Name" id="cf-name" required />
          </div>
          <div className="cf-group">
            <label>Mobile *</label>
            <input ref={phoneRef} type="tel" placeholder="+91 00000 00000" id="cf-phone" required />
          </div>
        </div>

        <div className="cf-group">
          <label>Email Address</label>
          <input ref={emailRef} type="email" placeholder="your@email.com" id="cf-email" />
        </div>

        <div className="cf-group">
          <label>Subject *</label>
          <select ref={subjectRef} id="cf-subject" required defaultValue="Admission Enquiry">
            <option value="Admission Enquiry">Admission Enquiry</option>
            <option value="Fee Structure">Fee Structure</option>
            <option value="Faculty Information">Faculty Information</option>
            <option value="Branch Details">Branch Details</option>
            <option value="Scholarship">Scholarship</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="cf-group">
          <label>Message *</label>
          <textarea
            ref={messageRef}
            placeholder="Write your message here..."
            id="cf-message"
            required
          />
        </div>

        <button className="submit-btn" onClick={onSubmit} disabled={submitting || cooldown > 0}>
          {buttonText ? (
            buttonText
          ) : (
            <>
              <i className="fas fa-paper-plane"></i> Send Message
            </>
          )}
        </button>
      </div>

      <SuccessModal open={modalOpen} message={modalMessage} onClose={() => setModalOpen(false)} />
    </>
  );
}
