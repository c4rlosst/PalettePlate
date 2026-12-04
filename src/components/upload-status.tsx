export type UploadStep =
  | { name: "preparing" }
  | { name: "uploading"; percent: number }
  | { name: "posting" };

/** Sending is only part of it: once the bytes are out, the server saves them. */
function describe(step: UploadStep) {
  if (step.name === "preparing") return "Preparing your photo…";
  if (step.name === "posting") return "Posting…";
  return step.percent < 100 ? "Uploading your photo…" : "Saving your photo…";
}

/** Laid over a photo while it is on its way. */
export function UploadStatus({ step }: { step: UploadStep }) {
  const percent =
    step.name === "uploading" && step.percent < 100 ? step.percent : undefined;
  return (
    <div className="upload-status">
      <span className="spinner" aria-hidden="true" />
      <strong role="status">{describe(step)}</strong>
      <div
        className="upload-bar"
        role="progressbar"
        aria-label="Photo upload"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <i
          className={percent === undefined ? "busy" : ""}
          style={percent === undefined ? undefined : { width: `${percent}%` }}
        />
      </div>
      <small>{percent === undefined ? "Almost there" : `${percent}%`}</small>
    </div>
  );
}
