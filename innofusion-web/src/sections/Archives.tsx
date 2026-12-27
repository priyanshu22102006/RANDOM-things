"use client";
import { useState } from "react";
import { Title, Logo, Wordmark } from "@/components/Common";
import { branding, event } from "@/config/event";
import { Familiar } from "./Familiar";
import { questions } from "@/content/copy";
export function FAQ() {
  const [selected, set] = useState(-1);
  return (
    <section id="faq" className="chapter">
      <div className="stacks" aria-hidden="true" />
      <Title name="faq" label="06 / The wizard’s knowledge" />
      <div className="knowledge" data-active={selected >= 0}>
        <div className="reveal">
          <img src="/assets/art/spellbook.webp" alt="" loading="lazy" />
          <Familiar kind="owl" placement="library" />
          <img
            key={selected}
            className="feather"
            src="/assets/art/quill.webp"
            alt=""
            loading="lazy"
          />
        </div>
        <div>
          {questions.map(([q, a], i) => (
            <div className="question" key={q}>
              <h3>
                <button
                  aria-expanded={i === selected}
                  aria-controls={"answer" + i}
                  onClick={() => set(selected === i ? -1 : i)}
                >
                  {q}
                  <span aria-hidden="true">{selected === i ? "−" : "+"}</span>
                </button>
              </h3>
              <div aria-hidden={i !== selected} id={"answer" + i}>
                <p>{a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Links({
  links,
  icons = false,
}: {
  links: Record<string, string>;
  icons?: boolean;
}) {
  const visible = Object.entries(links).filter(([, url]) => url || !icons);
  if (!visible.length) return <p>Official channels to be announced.</p>;
  return (
    <ul>
      {visible.map(([label, url]) => {
        const children = (
          <>
            {icons && (
              <img
                width="19"
                height="19"
                alt=""
                src={"/assets/art/" + label + ".svg"}
              />
            )}
            {label === "TwitterX" ? "Twitter / X" : label}
          </>
        );
        return (
          <li key={label}>
            {url ? <a href={url}>{children} ↗</a> : <span>{children}</span>}
          </li>
        );
      })}
    </ul>
  );
}
export function Archives() {
  return (
    <footer>
      <div className="skyline" aria-hidden="true">
        <div className="vaultDust" />
      </div>
      <div className="chapter">
        <img
          className="quill"
          width="190"
          height="90"
          loading="lazy"
          src="/assets/art/quill.webp"
          alt=""
        />
        <Familiar kind="fox" placement="archive" />
        <h3 className="wordmark">
          <Wordmark />
        </h3>
        <Title name="archives" />
        <div className="columns">
          <div>
            <h4>Organized by</h4>
            <Logo name="university" /> <Logo name="organizer" />
            <p>University of Engineering and Management, Kolkata</p>
            <p>Institute of Engineering &amp; Management, Kolkata</p>
            <div id="sponsors">
              <h4>Sponsors</h4>
              {branding.sponsor ? (
                <Logo name="sponsor" />
              ) : (
                <p>Sponsors to be announced.</p>
              )}
            </div>
          </div>
          <div id="team">
            <h4>Team contacts</h4>
            {event.contacts.length ? (
              event.contacts.map((c) => (
                <p key={c.href}>
                  <a href={c.href}>{c.name}</a>
                </p>
              ))
            ) : (
              <p>Team contacts to be announced.</p>
            )}
          </div>
          <div>
            <h4>Follow InnoFusion</h4>
            <Links links={event.social} icons />
          </div>
          <div>
            <h4>Previous editions</h4>
            <Links links={event.editions} />
            <a className="up" href="#home">
              Back to top ↑
            </a>
          </div>
        </div>
        <div className="end">
          © {new Date().getFullYear()} InnoFusion 4.0. All rights reserved.
          <small>The magic never ends.</small>
        </div>
      </div>
    </footer>
  );
}
