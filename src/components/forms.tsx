"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import {
  preferenceAction,
  deleteMealAction,
  profileAction,
} from "@/app/actions";
import type { browseFoods } from "@/server/data";
import { colourLabels } from "@/lib/rainbow";
import { FoodArt } from "./food-art";
import { Doodle } from "./doodle";
type Food = Awaited<ReturnType<typeof browseFoods>>[number];
export function FoodTiles({ foods }: { foods: Food[] }) {
  const [busy, start] = useTransition();
  const [message, setMessage] = useState("");
  const router = useRouter();
  function prefer(food: Food, preference: "liked" | "disliked") {
    start(async () => {
      const result = await preferenceAction({
        foodId: food.id,
        preference: food.preference === preference ? "clear" : preference,
      });
      setMessage(result.ok ? "Preference saved." : result.message);
      if (result.ok) router.refresh();
    });
  }
  return (
    <>
      <ul className="dishes">
        {foods.map((food, index) => (
          <li
            key={food.id}
            className="dish"
            style={{ animationDelay: `${Math.min(index, 11) * 35}ms` }}
          >
            <div className={`dish-plate ${food.colour}`}>
              <span className="dish-well" aria-hidden="true">
                <FoodArt id={food.id} category={food.category} />
              </span>
              <button
                className="dish-dislike"
                disabled={busy}
                aria-label={`Dislike ${food.filipinoName}`}
                aria-pressed={food.preference === "disliked"}
                onClick={() => prefer(food, "disliked")}
              >
                <Doodle
                  name={
                    food.preference === "disliked"
                      ? "broken-heart-filled"
                      : "broken-heart"
                  }
                  size={24}
                />
              </button>
              <button
                className="dish-like"
                disabled={busy}
                aria-label={`Like ${food.filipinoName}`}
                aria-pressed={food.preference === "liked"}
                onClick={() => prefer(food, "liked")}
              >
                <Doodle
                  name={food.preference === "liked" ? "heart-filled" : "heart"}
                  size={26}
                />
              </button>
            </div>
            <h3>{food.filipinoName}</h3>
            <p>{food.englishName}</p>
            <small>{colourLabels[food.colour]}</small>
          </li>
        ))}
      </ul>
      <p className="form-message" role="status">
        {message}
      </p>
    </>
  );
}
export function DeleteMeal({ id }: { id: string }) {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState("");
  return (
    <div className="delete-meal">
      <button
        className="icon-button"
        disabled={pending}
        aria-label="Delete meal"
        onClick={() => {
          if (window.confirm("Delete this meal from your log?"))
            start(async () => {
              const result = await deleteMealAction(id);
              setMessage(result.ok ? "" : result.message);
            });
        }}
      >
        <Trash2 size={16} />
      </button>
      {message && <p role="alert">{message}</p>}
    </div>
  );
}
export function ProfileForm({
  profile,
}: {
  profile: {
    name: string;
    email: string;
    region: string | null;
    gender: string | null;
    contactNumber: string | null;
  };
}) {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState("");
  return (
    <form
      className="profile-form"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        start(async () => {
          const result = await profileAction(Object.fromEntries(data));
          setMessage(result.ok ? "Profile saved." : result.message);
        });
      }}
    >
      <label>
        Name
        <input
          name="name"
          required
          maxLength={120}
          defaultValue={profile.name}
        />
      </label>
      <label>
        Email
        <input value={profile.email} disabled />
        <small>Verified account email</small>
      </label>
      <label>
        Region
        <input
          name="region"
          maxLength={100}
          defaultValue={profile.region || ""}
          placeholder="e.g. Davao Region"
        />
      </label>
      <label>
        <span>
          Gender <small>(optional)</small>
        </span>
        <input
          name="gender"
          maxLength={50}
          defaultValue={profile.gender || ""}
        />
      </label>
      <label>
        <span>
          Contact number <small>(optional)</small>
        </span>
        <input
          name="contactNumber"
          type="tel"
          maxLength={30}
          defaultValue={profile.contactNumber || ""}
        />
      </label>
      <button disabled={pending} className="button">
        {pending ? "Saving…" : "Save profile"}
      </button>
      <p role="status">{message}</p>
    </form>
  );
}
