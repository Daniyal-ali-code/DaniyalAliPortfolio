"use client";

import { useEffect, useState } from "react";

type Props = { compact?: boolean };

export default function ResumeDownload({ compact = false }: Props) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/resume.pdf", { method: "HEAD", cache: "no-store", signal: controller.signal })
      .then((response) => setAvailable(response.ok))
      .catch(() => setAvailable(false));
    return () => controller.abort();
  }, []);

  const className = compact
    ? "brut-btn brut-btn-primary px-3 py-2 text-[0.65rem] sm:text-xs"
    : "brut-btn brut-btn-primary w-fit";

  if (!available) {
    return (
      <span
        role="status"
        aria-label="Resume PDF has not been uploaded yet"
        title="Add your verified PDF as public/resume.pdf in the GitHub repository to enable this button."
        className={`${className} cursor-not-allowed opacity-60`}
      >
        Resume pending
      </span>
    );
  }

  return (
    <a
      href="/resume.pdf"
      download="Daniyal-Ali-Resume.pdf"
      className={className}
      aria-label="Download Daniyal Ali's resume as a PDF"
    >
      Download my resume <span aria-hidden="true">↓</span>
    </a>
  );
}
