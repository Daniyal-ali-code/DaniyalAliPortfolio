type Props = { compact?: boolean };

export default function ResumeDownload({ compact = false }: Props) {
  const className = compact
    ? "brut-btn px-3 py-2 text-[0.65rem] sm:text-xs opacity-70"
    : "brut-btn w-fit opacity-70";

  return (
    <span
      role="status"
      aria-label="CV is being prepared and is not available to download yet"
      title="The final CV has not been prepared yet."
      className={`${className} cursor-not-allowed`}
    >
      CV in preparation
    </span>
  );
}