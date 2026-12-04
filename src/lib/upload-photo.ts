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
