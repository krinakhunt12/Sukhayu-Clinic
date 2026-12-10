"use client";

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("open-cookie-settings"))}
      className="text-xs text-white/70 underline-offset-4 transition hover:text-brand hover:underline"
    >
      Cookie Settings
    </button>
  );
}

