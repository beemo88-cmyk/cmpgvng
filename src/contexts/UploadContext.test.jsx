import { describe, expect, it } from "vitest";
import { isAllowedFileType } from "./UploadContext.jsx";

describe("isAllowedFileType", () => {
  it("accepts an image when the browser provides a MIME type", () => {
    expect(isAllowedFileType({ name: "photo.jpg", type: "image/jpeg" })).toBe(true);
  });

  it("detects image files when mobile Safari leaves MIME type empty", () => {
    expect(isAllowedFileType({ name: "photo.HEIC", type: "" })).toBe(true);
  });

  it("rejects unsupported file extensions", () => {
    expect(isAllowedFileType({ name: "notes.pdf", type: "" })).toBe(false);
  });
});
