"use client";
import { useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { Photo } from "@/components/photo";
import { preparePhoto, uploadPhoto } from "@/lib/upload-photo";

/** Uploads a dish photo as soon as it is chosen; saving the recipe keeps it. */
export function RecipePhotoField({
  value,
  onChange,
  onBusy,
}: {
  value: string;
  onChange: (id: string) => void;
  onBusy: (busy: boolean) => void;
}) {
  const [percent, setPercent] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const busy = percent !== null;

  async function add(file: File) {
    setMessage("");
    setPercent(0);
    onBusy(true);
    try {
      const photo = await preparePhoto(file);
      const upload = await uploadPhoto(
        "/api/uploads?kind=recipe",
        photo,
        setPercent,
      );
      if (upload.id) onChange(upload.id);
      else setMessage(upload.message || "The photo could not be uploaded.");
    } catch (e) {
      setMessage(
        e instanceof Error ? e.message : "Something went wrong. Try again.",
      );
    }
    setPercent(null);
    onBusy(false);
  }

  return (
    <div className="recipe-photo-field">
      {value && (
        <Photo
          key={value}
          src={`/api/images/${value}`}
          alt="Photo of this dish"
          className="recipe-shot"
        />
      )}
      <div className="recipe-photo-actions">
        <label className="button button-secondary button-small">
          <ImagePlus size={17} />
          {busy ? `Uploading ${percent}%` : value ? "Change photo" : "Add photo"}
          <input
            type="file"
            className="visually-hidden"
            accept="image/jpeg,image/png,image/webp"
            disabled={busy}
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) add(file);
            }}
          />
        </label>
        {value && !busy && (
          <button
            type="button"
            className="button button-secondary button-small"
            onClick={() => onChange("")}
          >
            <Trash2 size={17} />
            Remove photo
          </button>
        )}
      </div>
      <p role="status" className="form-message">
        {message}
      </p>
    </div>
  );
}
