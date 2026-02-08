function generateSummary(content, wordCount = 20) {
  if (!content || typeof content !== "string") {
    return "";
  }

  const trimmed = content.trim();
  if (!trimmed) {
    return "";
  }

  const words = trimmed.split(/\s+/);
  if (words.length <= wordCount) {
    return trimmed;
  }

  return `${words.slice(0, wordCount).join(" ")}...`;
}

export { generateSummary };
