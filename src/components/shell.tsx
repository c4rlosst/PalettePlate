import { Fragment } from "react";
import Link from "next/link";
import { Doodle, ChefDoodle, CameraDoodle } from "./doodle";
import { HeaderMenu } from "./header-menu";
import { PlateMenu, PostPlate } from "./plate-menu";
export function Shell({
  children,
  active = "Today",
  bare = false,
}: {
  children: React.ReactNode;
  active?: string;
  /** Full-screen steps (with their own back arrow and button) drop the bottom bar. */
  bare?: boolean;
}) {
  const links = [
    { key: "Today", label: "Home", href: "/" },
    { key: "Foods", label: "Foods", href: "/foods" },
    { key: "Feed", label: "Feed", href: "/feed" },
    { key: "Recipes", label: "Recipes", href: "/recipes" },
  ];
  const tabs = [
    {
      key: "Today",
      label: "Home",
      href: "/",
      icon: (
        <Doodle
          name={active === "Today" ? "house-decorated" : "house"}
          size={36}
        />
      ),
    },
    {
      key: "Foods",
      label: "Foods",
      href: "/foods",
      icon: <Doodle name="salad" size={38} />,
    },
    {
      key: "Recipes",
      label: "Recipes",
      href: "/recipes",
      icon: <ChefDoodle size={38} />,
    },
    {
      key: "Feed",
      label: "Feed",
      href: "/feed",
      icon: <CameraDoodle size={38} />,
    },
  ];
  return (
    <div className={`app-frame ${bare ? "bare" : ""}`}>
      <header className="topbar">
        <div className="topbar-inner">
          <Link className="brand" href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="brand-logo"
              src="/logo.png"
              alt=""
              width={48}
              height={46}
            />
            <span className="wordmark">
              <strong>Palette</strong>
              <span>Plate</span>
            </span>
          </Link>
          <nav className="top-nav" aria-label="Main navigation">
            {links.map(({ key, label, href }) => (
              <Link
                key={key}
                href={href}
                className={`nav-link ${active === key ? "active" : ""}`}
                aria-current={active === key ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="top-actions">
            {/* The Feed has its own plate at the bottom, for posting. */}
            {active !== "Feed" && (
              <PlateMenu id="plate-menu-top" className="plate-top" />
            )}
            <Link
              href="/profile"
              className="avatar-link"
              aria-label="Your profile"
              aria-current={active === "Profile" ? "page" : undefined}
            >
              <Doodle name="gingerbread" size={34} />
            </Link>
          </div>
          {/* On phones, Profile sits up here beside the menu. */}
          <div className="phone-actions">
            <Link
              href="/profile"
              className="phone-profile"
              aria-label="Your profile"
              aria-current={active === "Profile" ? "page" : undefined}
            >
              <Doodle name="gingerbread" size={34} />
            </Link>
            <HeaderMenu active={active} />
          </div>
        </div>
      </header>
      <main id="main-content">{children}</main>
      {!bare && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {tabs.map(({ key, label, href, icon }, index) => (
            <Fragment key={key}>
              {index === 2 &&
                (active === "Feed" ? <PostPlate /> : <PlateMenu />)}
              <Link
                href={href}
                aria-current={active === key ? "page" : undefined}
              >
                {icon}
                <span>{label}</span>
              </Link>
            </Fragment>
          ))}
        </nav>
      )}
    </div>
  );
}
