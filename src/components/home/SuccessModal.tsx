"use client";

export default function SuccessModal({
  open,
  message,
  onClose,
}: {
  open: boolean;
  message: string;
  onClose: () => void;
}) {
  return (
    <div className={`modal-overlay${open ? " open" : ""}`} id="successModal">
      <div className="modal">
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <i className="fas fa-times"></i>
        </button>
        <div style={{ fontSize: 60, marginBottom: 16 }}>✅</div>
        <h3>Thank You!</h3>
        <p id="modalMessage">{message || "Your enquiry has been submitted successfully. Our team will contact you within 24 hours."}</p>
        <button className="btn btn-red" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
