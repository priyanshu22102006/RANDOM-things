"use client";
import { useState } from "react";
import { Title, Logo } from "@/components/Common";
import { event } from "@/config/event";
import { questions } from "@/content/copy";
export function FAQ() {
  const [selected, set] = useState(-1);
  return (
    <section id="faq" className="chapter">
      <Title
        name="faq"
        label="06 / The wizard’s knowledge"
        intro="Every great adventure begins with a question. Discover everything you need to know before your magical journey begins."
      />
      <div className="knowledge">
        <div className="reveal">
          <img src="/assets/art/spellbook.webp" alt="" loading="lazy" />
          <small>The ancient archives</small>
          <p>Seek knowledge, and the answers shall reveal themselves.</p>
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
                  <span>{selected === i ? "−" : "+"}</span>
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
  return (
    <ul>
      {Object.entries(links).map(([label, url]) => {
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
      <div className="chapter">
        <img
          className="quill"
          width="190"
          height="90"
          loading="lazy"
          src="/assets/art/quill.webp"
          alt=""
        />
        <h3>InnoFusion 4.0</h3>
        <Title name="archives" />
        <div className="columns">
          <div>
            <h4>Organized by</h4>
            <Logo name="university" /> <Logo name="organizer" />
            <p>University of Engineering and Management, Kolkata</p>
            <p>Institute of Engineering &amp; Management, Kolkata</p>
            <div id="sponsors">
              <h4>Sponsors</h4>
              <Logo name="sponsor" />
            </div>
          </div>
          <div id="team">
            <h4>
              The Keepers
              <br /> of Knowledge
            </h4>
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
            <h4>
              Find us in the
              <br /> magical world
            </h4>
            <Links links={event.social} icons />
          </div>
          <div>
            <h4>
              Previous
              <br /> chapters
            </h4>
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
