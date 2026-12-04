"use client";
import { useRef } from "react";
import Link from "next/link";
import { Camera } from "lucide-react";
import { Doodle, UtensilsDoodle } from "./doodle";

/** The plate in the middle of the phone's bottom bar: tap it to add a meal. */
export function PlateMenu() {
  const menu = useRef<HTMLDivElement>(null);
  const close = () => menu.current?.hidePopover();
  return (
    <>
      <button
        type="button"
        className="plate-button"
        aria-label="Add a meal"
        popoverTarget="plate-menu"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icons/plate.png" alt="" width={122} height={122} />
        {/* The plus sets the table: it gives way to a fork and spoon when open. */}
        <span className="plate-mark">
          <Doodle name="plus" size={34} className="plate-plus" />
          <UtensilsDoodle size={46} className="plate-utensils" />
        </span>
      </button>
      {/* The browser closes a popover on a tap outside it or on Escape. */}
      <div ref={menu} id="plate-menu" className="plate-menu" popover="auto">
        <Link href="/log" onClick={close}>
          <span className="plate-menu-icon">
            <Doodle name="pencil" size={30} />
          </span>
          <strong>Log a meal</strong>
          <small>Add it to your plate</small>
        </Link>
        <Link href="/feed" onClick={close}>
          <span className="plate-menu-icon">
            <Camera size={26} />
          </span>
          <strong>Post a meal</strong>
          <small>Share a photo in the feed</small>
        </Link>
      </div>
    </>
  );
}
