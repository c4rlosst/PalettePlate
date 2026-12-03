"use client";
import { useEffect, useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { deleteReminderAction } from "@/app/actions";

/** Opens the calendar on the current month; earlier months are above it. */
export function ScrollToMonth({ id }: { id: string }) {
  useEffect(() => {
    // Leave the page at the top if there is something new to read there.
    if (!window.location.search) document.getElementById(id)?.scrollIntoView();
  }, [id]);
  return null;
}

export function DeleteReminder({ id, title }: { id: string; title: string }) {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState("");
  return (
    <>
      <button
        type="button"
        className="icon-button"
        disabled={pending}
        aria-label={`Delete reminder ${title}`}
        onClick={() => {
          if (window.confirm(`Delete the reminder “${title}”?`))
            start(async () => {
              const result = await deleteReminderAction(id);
              setMessage(result.ok ? "" : result.message);
            });
        }}
      >
        <Trash2 size={17} />
      </button>
      {message && (
        <p role="alert" className="error">
          {message}
        </p>
      )}
    </>
  );
}
