import Link from "next/link";
import { Doodle, ChefDoodle } from "./doodle";
import { HeaderMenu } from "./header-menu";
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
      key: "Log meal",
      label: "Log meal",
      href: "/log",
      icon: <Doodle name="plus" size={28} className="on-dark" />,
    },
    {
      key: "Recipes",
      label: "Recipes",
      href: "/recipes",
      icon: <ChefDoodle size={38} />,
    },
    {
      key: "Profile",
      label: "Profile",
      href: "/profile",
      icon: <Doodle name="gingerbread" size={38} />,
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
            <Link href="/log" className="button button-brick button-small">
              <Doodle name="plus" size={16} className="on-dark" />
              Log meal
            </Link>
            <Link
              href="/profile"
              className="avatar-link"
              aria-label="Your profile"
              aria-current={active === "Profile" ? "page" : undefined}
            >
              <Doodle name="gingerbread" size={34} />
            </Link>
          </div>
          <HeaderMenu active={active} />
        </div>
      </header>
      <main id="main-content">{children}</main>
      {!bare && (
        <footer className="page-footer">
          <span>
            Made for everyday Filipino meals. Small choices, more color, your
            own pace.
          </span>
        </footer>
      )}
      {!bare && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {tabs.map(({ key, label, href, icon }) => (
            <Link
              href={href}
              key={key}
              className={key === "Log meal" ? "tab-log" : undefined}
              aria-current={active === key ? "page" : undefined}
            >
              {icon}
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
