"use client";
import { hallTrack } from "@/animation/journey";
import { closedBook, openBook } from "@/rendering/book";
import { useState } from "react";
import { Title, Modal } from "@/components/Common";
import { tracks } from "@/content/copy";
import { event } from "@/config/event";
import { milestones, activeId, activeIndex } from "@/config/timeline";
export function Hall() {
  return (
    <section id="hall" style={hallTrack} className="scene">
      <span id="about" tabIndex={-1} />
      <div className="pin hallStage">
        <div className="hall">
          <div className="chapterIntro" data-caption="chapter">
            A new chapter unfolds.
          </div>
          <div className="hallContent">
            <div className="bookSpace" aria-hidden="true">
              <link
                rel="preload"
                as="image"
                href={closedBook}
                media="(prefers-reduced-motion: no-preference)"
                fetchPriority="low"
              />
              <div className="bookFrames" />
              <img
                src={openBook}
                alt=""
                width={1280}
                height={720}
                fetchPriority="low"
                onError={(event) => {
                  const image = event.currentTarget;
                  if (image.getAttribute("src") !== closedBook)
                    image.src = closedBook;
                }}
              />
            </div>
            <article>
              <Title name="hall" label="01 / Beyond the ordinary" />
              <p>
                InnoFusion is a <em>30-hour hackathon</em> hosted by the
                University of Engineering and Management (UEM), Kolkata,
                bringing students from across the country together to devise
                innovative solutions for <em>real-world problems</em>. This
                event provides a collaborative space for students to showcase
                their skills, gain <em>hands-on experience</em> with new
                technologies, and create projects with societal impact.
              </p>
              <p>
                Established in 2014 and located in New Town, Kolkata, UEM offers
                students significant industry exposure due to its proximity to
                top corporates and the Netaji Subhash International Airport.
                Ranked among India&apos;s top 10 institutes by the NPTEL
                program, the IEM UEM group is recognized for its
                industry-focused education, fostering a culture of innovation,
                discipline, and excellence. With robust placement support, the
                group ensures promising career starts, consistently securing 1
                to 2 job offers per student.
              </p>
              <a className="button" href="#tracks">
                Continue the journey <b>→</b>
              </a>
            </article>
          </div>
        </div>
        <div className="nextChapter" data-caption="imagination">
          <span>The journey continues</span>
          Let imagination <br />
          take form.
        </div>
      </div>
    </section>
  );
}
export function Tracks() {
  return (
    <section id="tracks" className="chapter">
      <Title
        name="tracks"
        label="02 / Explore the disciplines"
        intro="Every great innovation begins with a different kind of magic."
      />
      <div className="grid">
        {tracks.map(([name, text], i) => (
          <article className="track reveal" key={name}>
            <img
              width="770"
              height="516"
              src={"/assets/art/track" + i + ".webp"}
              loading="lazy"
              alt=""
            />
            <small>Track 0{i + 1}</small>
            <h3>{name}</h3>
            <p>{text}</p>
            <button
              className="explore"
              aria-label={"Explore " + name}
              onClick={() =>
                document
                  .querySelector<HTMLDialogElement>("#track" + i)
                  ?.showModal()
              }
            >
              Explore discipline <span>↗</span>
            </button>
            <Modal title={name} id={"track" + i}>
              <img
                loading="lazy"
                src={"/assets/art/track" + i + ".webp"}
                alt=""
              />
              <p>{text}</p>
              <p>Problem statements to be announced.</p>
            </Modal>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Timeline() {
  const path =
    "M50 0 " +
    milestones
      .map((_, i) => (i % 2 ? "c50 38 50 62 0 100" : "c-50 38 -50 62 0 100"))
      .join(" ");
  const current = activeIndex(milestones, activeId);
  return (
    <section className="chapter" id="timeline">
      <Title
        name="timeline"
        label="03 / The journey begins"
        intro="Every great journey has a beginning. Follow the path to innovation."
      />
      {milestones.some((m) => !m.date) && (
        <p className="notice">Official schedule pending</p>
      )}
      <div className="journey">
        <div className="guide" aria-hidden="true">
          <i />
          <svg
            viewBox={"0 0 100 " + milestones.length * 100}
            preserveAspectRatio="none"
            fill="none"
          >
            <path d={path} stroke="#493e5f" vectorEffect="non-scaling-stroke" />
            <path
              d={path}
              stroke="#ffd365"
              vectorEffect="non-scaling-stroke"
              strokeWidth="1.6"
            />
          </svg>
        </div>
        <ol>
          {milestones.map(({ id, name, date, description, icon }, i) => (
            <li
              key={id}
              data-status={
                i === current
                  ? "active"
                  : i < current
                    ? "completed"
                    : "upcoming"
              }
            >
              <div>
                <span className="number">{String(i + 1).padStart(2, "0")}</span>
                <small>
                  {i === current
                    ? "Active"
                    : i < current
                      ? "Completed"
                      : "Upcoming"}
                </small>
                <h3>{name}</h3>
                <strong>{date ?? "To Be Announced"}</strong>
                <p>{description}</p>
              </div>
              {icon && (
                <img
                  loading="lazy"
                  alt=""
                  width="230"
                  height="230"
                  src={icon}
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
function Treasure({ rank, i }: { rank: string; i: number }) {
  const [open, set] = useState(false);
  return (
    <article className="treasure reveal">
      <button
        aria-expanded={open}
        aria-controls={"reward" + i}
        onClick={() => set(!open)}
      >
        <span className="chest">
          {["Closed", ""].map((state) => (
            <img
              key={state}
              loading="lazy"
              src={"/assets/art/chest" + i + state + ".webp"}
              alt=""
            />
          ))}
        </span>
        <small>{rank} place</small>
        <span>{open ? "Close chest" : "Tap to reveal"}</span>
      </button>
      <h3 id={"reward" + i} hidden={!open}>
        {event.prizes[i] || "To Be Announced"}
      </h3>
    </article>
  );
}
export function Rewards() {
  return (
    <section className="chapter" id="prizes">
      <Title
        name="rewards"
        label="04 / The grand rewards"
        intro="Three treasures. Three extraordinary achievements. One unforgettable journey."
      />
      <div className="grid">
        {["First", "Second", "Third"].map((rank, i) => (
          <Treasure key={rank} i={i} rank={rank} />
        ))}
      </div>
    </section>
  );
}
export function Grounds() {
  return (
    <section className="scene" id="grounds">
      <div className="pin grounds">
        <Title
          name="map"
          label="05 / Find your way"
          intro="Every great adventure has a destination. Discover where your magical journey begins."
        />
        <div className="scroll">
          <div className="paper">
            <img loading="lazy" src="/assets/art/map-parchment.webp" alt="" />
            <img
              loading="lazy"
              src="/assets/art/uem-campus.svg"
              alt="UEM Kolkata in New Town, southeast of St. Xavier’s University and northwest of IIT Kharagpur Research Park. Illustrative map, not to scale."
            />
            <img loading="lazy" src="/assets/art/uem-banner.svg" alt="" />
            <a
              className="hit"
              href={event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open University of Engineering and Management (UEM), Kolkata in Google Maps (new tab)"
            />
          </div>
          {[0, 1].map((n) => (
            <img
              key={n}
              loading="lazy"
              className={"rod rod" + n}
              src="/assets/art/roller.webp"
              alt=""
            />
          ))}
        </div>
        <small>Illustrative map · Not to scale</small>
      </div>
    </section>
  );
}
