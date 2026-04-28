"use client";

import { useRef, useState } from "react";
import SuccessModal from "./SuccessModal";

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
const TEMPLATE_ID = "template_oqywgn8";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

let initialized = false;
function ensureInit() {
  if (initialized || typeof window === "undefined" || !window.emailjs) return;
  window.emailjs.init({ publicKey: PUBLIC_KEY });
  initialized = true;
}

export default function AdmissionForm() {
  const [submitting, setSubmitting] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const nameRef = useRef<HTMLInputElement>(null);
  const classRef = useRef<HTMLSelectElement>(null);
  const parentRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const branchRef = useRef<HTMLSelectElement>(null);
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
      student_name: nameRef.current?.value.trim() ?? "",
      class_applied: classRef.current?.value ?? "",
      parent_name: parentRef.current?.value.trim() ?? "",
      mobile: phoneRef.current?.value.trim() ?? "",
      branch: branchRef.current?.value ?? "",
      message: messageRef.current?.value.trim() ?? "",
    };

    if (!params.student_name || !params.mobile || !params.class_applied) {
      alert("Please fill in all required fields (*)");
      return;
    }
    if (!/^[0-9]{10}$/.test(params.mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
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
        "Your admission enquiry has been submitted! Our counsellor will contact you within 24 hours. Thank you for choosing Sri Sai Inter College.",
      );
      setModalOpen(true);
      [nameRef, parentRef, phoneRef, messageRef].forEach((r) => {
        if (r.current) r.current.value = "";
      });
      if (classRef.current) classRef.current.value = "";
      if (branchRef.current) branchRef.current.value = "";
      startCooldown(60);
    } catch (err) {
      alert("Sorry, we couldn't send your enquiry. Please try again or call us directly.");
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
      <div className="admission-form reveal-right">
        <h3>📋 Admission Enquiry</h3>
        <div className="form-row">
          <div className="form-group">
            <label>Student&apos;s Name *</label>
            <input ref={nameRef} type="text" id="adm-name" placeholder="Full Name" required />
          </div>
          <div className="form-group">
            <label>Class Applying For *</label>
            <select ref={classRef} id="adm-class" required>
              <option value="">Select Class</option>
              <optgroup label="UP Board Wing">
                <option value="Class 6">Class 6</option>
                <option value="Class 7">Class 7</option>
                <option value="Class 8">Class 8</option>
                <option value="Class 9">Class 9</option>
                <option value="Class 10">Class 10</option>
                <option value="Class 11 (Science)">Class 11 (Science)</option>
                <option value="Class 12 (Science)">Class 12 (Science)</option>
              </optgroup>
              <optgroup label="IIT-JEE / NEET Wing">
                <option value="Primary Classes">Primary Classes</option>
                <option value="IIT-JEE Foundation">IIT-JEE Foundation</option>
                <option value="IIT-JEE Crash Course">IIT-JEE Crash Course</option>
                <option value="NEET Foundation">NEET Foundation</option>
                <option value="NEET Crash Course">NEET Crash Course</option>
              </optgroup>
            </select>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Parent&apos;s Name *</label>
            <input ref={parentRef} type="text" id="adm-parent" placeholder="Parent / Guardian Name" required />
          </div>
          <div className="form-group">
            <label>Mobile Number *</label>
            <input ref={phoneRef} type="tel" id="adm-phone" placeholder="+91 00000 00000" required />
          </div>
        </div>
        <div className="form-group">
          <label>Branch *</label>
          <select ref={branchRef} id="adm-branch" required>
            <option value="">Select Branch</option>
            <option value="UP Board Wing">UP Board Wing (6th to 12th)</option>
            <option value="IIT-JEE / NEET Wing">IIT-JEE / NEET Premium Wing</option>
          </select>
        </div>
        <div className="form-group">
          <label>Any Message</label>
          <textarea
            ref={messageRef}
            id="adm-message"
            placeholder="Any specific query or requirement..."
            rows={3}
          />
        </div>
        <button
          className="form-submit"
          onClick={onSubmit}
          disabled={submitting || cooldown > 0}
        >
          {buttonText ? (
            buttonText
          ) : (
            <>
              <i className="fas fa-paper-plane"></i> Submit Enquiry
            </>
          )}
        </button>
      </div>

      <SuccessModal
        open={modalOpen}
        message={modalMessage}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
