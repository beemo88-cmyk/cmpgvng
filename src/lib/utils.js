/**
 * Utility functions
 */

export function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

export function formatFileSize(bytes) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

export function isImageFile(fileOrType) {
  const value =
    typeof fileOrType === "string"
      ? fileOrType
      : `${fileOrType?.type || ""} ${fileOrType?.name || ""}`;
  const normalized = value.toLowerCase();
  return (
    normalized.includes("image/") ||
    /\.(avif|gif|heic|heif|jpeg|jpg|png|webp)(?:$|[?#])/i.test(normalized)
  );
}

export function getFilePreviewUrl(file) {
  if (isImageFile(file)) {
    return URL.createObjectURL(file);
  }
  return null;
}

export function getFileIcon(type) {
  if (isImageFile(type)) return "🖼️";
  if (type.startsWith("video/")) return "🎬";
  return "📄";
}
