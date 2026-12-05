"use client";
import { useId, useState } from "react";

/** A recipe dropdown that can be typed into to narrow the cookbook. */
export function RecipePicker({
  recipes,
  value,
  disabled,
  onChange,
}: {
  recipes: { id: string; name: string }[];
  value: string;
  disabled: boolean;
  onChange: (id: string) => void;
}) {
  const listId = useId();
  // What has been typed while the list is open; null while it is closed.
  const [query, setQuery] = useState<string | null>(null);
  const [active, setActive] = useState(0);
  const open = query !== null && !disabled;
  const wanted = (query ?? "").trim().toLowerCase();
  const matches = recipes.filter((r) => r.name.toLowerCase().includes(wanted));
  const options = wanted
    ? matches
    : [{ id: "", name: "No recipe" }, ...matches];
  const chosen = recipes.find((r) => r.id === value)?.name ?? "";

  function pick(id: string) {
    onChange(id);
    setQuery(null);
  }
  function show(text: string) {
    setQuery(text);
    setActive(0);
  }
  function move(step: number) {
    const next = Math.max(0, Math.min(options.length - 1, active + step));
    setActive(next);
    document
      .getElementById(`${listId}-${next}`)
      ?.scrollIntoView({ block: "nearest" });
  }

  return (
    <div className="recipe-picker">
      <input
        role="combobox"
        aria-label="Cookbook recipe"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={
          open && options[active] ? `${listId}-${active}` : undefined
        }
        autoComplete="off"
        placeholder={(open && chosen) || "Search recipes"}
        value={open ? query : chosen}
        disabled={disabled}
        onFocus={() => show("")}
        onClick={() => {
          if (!open) show("");
        }}
        onChange={(e) => show(e.target.value)}
        onBlur={() => {
          // A name typed out in full counts, even if it was never tapped.
          const typed = recipes.find((r) => r.name.toLowerCase() === wanted);
          if (typed) onChange(typed.id);
          setQuery(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (!open) show("");
            else move(e.key === "ArrowDown" ? 1 : -1);
          } else if (e.key === "Enter") {
            // Never send the post from here.
            e.preventDefault();
            if (open && options[active]) pick(options[active].id);
          } else if (e.key === "Escape") setQuery(null);
        }}
      />
      {open && (
        // Keeps focus in the box while the list is tapped or scrolled.
        <div className="recipe-options" onMouseDown={(e) => e.preventDefault()}>
          <ul id={listId} role="listbox" aria-label="Recipes">
            {options.map((r, index) => (
              <li
                key={r.id || "none"}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={index === active}
                onClick={() => pick(r.id)}
              >
                {r.name}
              </li>
            ))}
          </ul>
          {!options.length && <p role="status">No recipes match that.</p>}
        </div>
      )}
    </div>
  );
}
