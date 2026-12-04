"use client";
import { useRef, useState, useTransition } from "react";
import { Camera, Trash2 } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { UploadStatus, type UploadStep } from "@/components/upload-status";
import { uploadPhoto } from "@/lib/upload-photo";
import { setAvatarAction, removeAvatarAction } from "@/app/actions";

/** Crop to a centered square and shrink, which also removes camera metadata such as GPS. */
async function squarePhoto(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser cannot prepare photos.");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 512);
  ctx.drawImage(
    bitmap,
    (bitmap.width - side) / 2,
    (bitmap.height - side) / 2,
    side,
    side,
    0,
    0,
    512,
    512,
  );
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.88),
  );
  if (!blob) throw new Error("That photo could not be prepared.");
  return blob;
}

export function AvatarUploader({
  name,
  image,
}: {
  name: string;
  image: string | null;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const [removing, start] = useTransition();
  const [step, setStep] = useState<UploadStep | null>(null);
  const pending = removing || step !== null;

  async function pick(file: File | undefined) {
    if (!file) return;
    setMessage("");
    setStep({ name: "preparing" });
    try {
      const photo = await squarePhoto(file);
      setStep({ name: "uploading", percent: 0 });
      const upload = await uploadPhoto(
        "/api/uploads?kind=avatar",
        photo,
        (percent) => setStep({ name: "uploading", percent }),
      );
      if (!upload.id) {
        setMessage(upload.message || "The photo could not be uploaded.");
        return;
      }
      const result = await setAvatarAction(upload.id);
      if (!result.ok) setMessage(result.message);
    } catch (e) {
      setMessage(
        e instanceof Error ? e.message : "Something went wrong. Try again.",
      );
    } finally {
      setStep(null);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <section className="avatar-uploader" aria-label="Profile picture">
      <Avatar name={name} src={image} size={88} />
      <div>
        <h2>Profile picture</h2>
        <p className="muted">Shown on your posts, comments and profile page.</p>
        <div className="avatar-actions">
          <label className="button button-secondary button-small avatar-pick">
            <Camera size={16} /> {image ? "Change photo" : "Add a photo"}
            <input
              ref={input}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              disabled={pending}
              onChange={(e) => pick(e.target.files?.[0])}
            />
          </label>
          {image && (
            <button
              type="button"
              className="button button-secondary button-small"
              disabled={pending}
              onClick={() =>
                start(async () => {
                  const result = await removeAvatarAction();
                  if (!result.ok) setMessage(result.message);
                })
              }
            >
              <Trash2 size={15} /> Remove
            </button>
          )}
        </div>
        {step && <UploadStatus step={step} />}
        <p role="status" className="form-message">
          {removing ? "Removing…" : message}
        </p>
      </div>
    </section>
  );
}
