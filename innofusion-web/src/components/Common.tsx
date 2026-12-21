"use client";
import { useRef } from "react";
import { branding, chapters, event, navigation } from "@/config/event";
export function Logo({ name }: { name: keyof typeof branding }) {
  return (
    <img
      className="brand"
      width="116"
      height="54"
      alt={name + " logo"}
      src={"/assets/branding/" + branding[name]}
      onError={(e) => {
        e.currentTarget.style.visibility = "hidden";
      }}
    />
  );
}
const sizes = {
  hall: [1560, 408],
  tracks: [1560, 397],
  timeline: [1560, 406],
  rewards: [1465, 448],
  map: [1560, 389],
  faq: [1560, 425],
  archives: [1560, 127],
};
export function Title({
  name,
  label,
  intro,
}: {
  name: keyof typeof chapters;
  label?: string;
  intro?: string;
}) {
  return (
    <div className="heading">
      {label && <p className="kicker">{label}</p>}
      <h2>
        <img
          loading="lazy"
          width={sizes[name][0]}
          height={sizes[name][1]}
          src={"/assets/typography/" + name + ".webp"}
          alt={chapters[name]}
        />
      </h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}
export function Register() {
  return event.registrationUrl ? (
    <a href={event.registrationUrl} className="button gold">
      Register now <b>↗</b>
    </a>
  ) : (
    <button
      className="button gold"
      onClick={() => {
        document.querySelector<HTMLDialogElement>("#menu")?.close();
        document.querySelector<HTMLDialogElement>("#registration")?.showModal();
      }}
    >
      Register now <b>↗</b>
    </button>
  );
}
export function Modal({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <dialog
      id={id}
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <article>
        <form method="dialog">
          <button aria-label="Close">×</button>
        </form>
        <h3>{title}</h3>
        {children}
      </article>
    </dialog>
  );
}
export function Navigation() {
  const menu = useRef<HTMLDialogElement>(null);
  const links = navigation.map(([name, id]) => (
    <a key={id} href={"#" + id} onClick={() => menu.current?.close()}>
      {name}
    </a>
  ));
  return (
    <>
      <a className="skip" href="#about">
        Skip animation
      </a>
      <header>
        <a href="#home" aria-label="InnoFusion home">
          <Logo name="event" />
        </a>
        <nav aria-label="Primary">{links}</nav>
        <Register />
        <button
          className="menu"
          aria-haspopup="dialog"
          aria-controls="menu"
          onClick={() => menu.current?.showModal()}
        >
          Menu <span>☰</span>
        </button>
      </header>
      <dialog ref={menu} id="menu" aria-label="Navigation">
        <article>
          <form method="dialog">
            <button aria-label="Close menu">×</button>
          </form>
          <nav aria-label="Mobile">{links}</nav>
          <Register />
        </article>
      </dialog>
      <Modal id="registration" title="Registration">
        <p>Registration details and dates are awaiting confirmation.</p>
      </Modal>
    </>
  );
}
