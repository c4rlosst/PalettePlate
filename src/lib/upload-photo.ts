/**
 * Sends a prepared photo to the server, reporting how much of it has left the
 * device. fetch cannot report upload progress, so this uses XMLHttpRequest.
 */
export function uploadPhoto(
  url: string,
  photo: Blob,
  onProgress: (percent: number) => void,
): Promise<{ id?: string; message?: string }> {
  return new Promise((resolve) => {
    const body = new FormData();
    body.append("file", photo, "photo.jpg");
    const request = new XMLHttpRequest();
    request.open("POST", url);
    request.responseType = "json";
    request.upload.onprogress = (event) => {
      if (event.lengthComputable)
        onProgress(Math.round((event.loaded / event.total) * 100));
    };
    request.onload = () => {
      const data = (request.response ?? {}) as { id?: string; message?: string };
      resolve(
        request.status < 300 && data.id ? { id: data.id } : { message: data.message },
      );
    };
    request.onerror = () =>
      resolve({ message: "The connection dropped. Check it and try again." });
    request.send(body);
  });
}

/** Resize and re-encode in the browser: keeps uploads small and strips camera metadata such as GPS. */
export async function preparePhoto(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser cannot prepare photos.");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.85),
  );
  if (!blob) throw new Error("That photo could not be prepared.");
  return blob;
}
