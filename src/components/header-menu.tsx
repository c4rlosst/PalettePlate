"use client";
import { useRef } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { Doodle, ChefDoodle, CameraDoodle } from "./doodle";

export function HeaderMenu({ active }: { active: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  const items = [
    {
      key: "Today",
      label: "Home",
      href: "/",
      icon: <Doodle name="house" size={32} />,
    },
    {
      key: "Log meal",
      label: "Log meal",
      href: "/log",
      icon: <Doodle name="plus" size={24} />,
    },
    {
      key: "Calendar",
      label: "My Calendar",
      href: "/calendar",
      icon: <Doodle name="calendar" size={32} />,
    },
    {
      key: "Foods",
      label: "Foods",
      href: "/foods",
      icon: <Doodle name="salad" size={34} />,
    },
    {
      key: "Feed",
      label: "Feed",
      href: "/feed",
      icon: <CameraDoodle size={34} />,
    },
    {
      key: "Recipes",
      label: "Recipes",
      href: "/recipes",
      icon: <ChefDoodle size={34} />,
    },
    {
      key: "Profile",
      label: "Profile",
      href: "/profile",
      icon: <Doodle name="gingerbread" size={34} />,
    },
  ];
  return (
    <>
      <button
        type="button"
        className="menu-button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Doodle name="menu" size={34} />
      </button>
      <dialog
        ref={dialog}
        className="menu-sheet"
        aria-label="Menu"
        onClick={(event) => {
          // A click on the dimmed backdrop lands on the dialog element itself.
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="menu-inner">
          <div className="menu-head">
            <strong>Menu</strong>
            <button
              type="button"
              className="icon-button"
              aria-label="Close menu"
              onClick={close}
            >
              <X size={22} />
            </button>
          </div>
          <nav aria-label="Menu">
            {items.map((item, index) => (
              <Link
                key={item.key}
                style={{ animationDelay: `${90 + index * 45}ms` }}
                href={item.href}
                onClick={close}
                aria-current={active === item.key ? "page" : undefined}
              >
                <span className="menu-icon">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
