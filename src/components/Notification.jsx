function Notification({ message, type, onClose }) {
  if (!message) {
    return null;
  }

  return (
    <div className={`notification notification-${type}`}>
      <div className="notification-content">
        <div className="notification-icon">
          {type === "error" ? "!" : "✓"}
        </div>

        <div>
          <p className="notification-title">
            {type === "error"
              ? "Something went wrong"
              : "Media Vault"}
          </p>

          <p className="notification-message">
            {message}
          </p>
        </div>
      </div>

      <button
        className="notification-close"
        onClick={onClose}
      >
        ×
      </button>
    </div>
  );
}

export default Notification;