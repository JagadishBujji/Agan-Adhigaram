// Built-in stand-ins for the payment and loading animations that used to load from
// lottie.host (the files there now return 403). No outside requests, so they can't break.
// Styles: .aa-spinner / .aa-status-icon in src/index.css

export function Spinner({ label = "Loading" }) {
  return (
    <div className="aa-status-visual" role="status" aria-live="polite">
      <span className="aa-spinner" aria-hidden="true" />
      <span className="visually-hidden">{label}</span>
    </div>
  );
}

export function FailedIcon({ label = "Payment failed" }) {
  return (
    <div className="aa-status-visual" role="img" aria-label={label}>
      <svg className="aa-status-icon" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="30" fill="#fdecea" stroke="#d32f2f" strokeWidth="3" />
        <path d="M22 22 L42 42 M42 22 L22 42" stroke="#d32f2f" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
