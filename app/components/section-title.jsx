"use client";

export default function SectionTitle({ title, className = "" }) {
  const safeTitle = String(title || "").trim();

  if (!safeTitle) return null;

  const words = safeTitle.split(/\s+/);

  if (words.length === 1) {
    return <span className="text-(--accent)">{safeTitle}</span>;
  }

  const firstPart = words.slice(0, -1).join(" ");
  const highlightedWord = words[words.length - 1];

  return (
    <>
      <span className={className}>{firstPart} </span>
      <span className="text-(--accent)">{highlightedWord}</span>
    </>
  );
}
