"use client";
import { hallTrack } from "@/animation/journey";
import { closedBook, openBook } from "@/rendering/book";
import { useState } from "react";
import { PrizeChest } from "./PrizeChest";
import { ClockMoth } from "./ClockMoth";
import { ArtifactClips, artifactClip } from "./ArtifactClips";
import { Modal, Title } from "@/components/Common";

import { event } from "@/config/event";
import { milestones, activeId, activeIndex } from "@/config/timeline";
export function Hall() {
  return (
    <section id="hall" style={hallTrack} className="scene">
      <span id="about" tabIndex={-1} />
      <div className="pin hallStage">
        <div className="hall">
          <div className="candlelight" aria-hidden="true">
            {[8, 15, 32, 39, 84, 93].map((x, i) => (
              <i
                key={x}
                style={{
                  left: x + "%",
                  top: 15 + ((i * 17) % 28) + "%",
                  animationDelay: -i * 1.4 + "s",
                }}
              />
            ))}
          </div>
          <div className="chapterIntro" data-caption="chapter">
            A new chapter unfolds.
          </div>
          <div className="hallContent">
            <div className="bookSpace" aria-hidden="true">
              <div className="bookFrames" />
              <img
                src={openBook}
                loading="lazy"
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
            <div className="reading">
              <article>
                <Title name="hall" label="01 / Beyond the ordinary" />
                <p>
                  <em>InnoFusion</em> is a 30-hour hackathon hosted by the
                  University of Engineering and Management (UEM), Kolkata,
                  bringing students from across the country together to devise
                  innovative solutions for real-world problems. This event
                  provides a collaborative space for students to showcase their
                  skills, gain hands-on experience with new technologies, and
                  create projects with societal impact.
                </p>
                <p>
                  Established in 2014 and located in New Town, Kolkata, UEM
                  offers students significant industry exposure due to its
                  proximity to top corporates and the Netaji Subhash
                  International Airport. Ranked among India&apos;s top 10
                  institutes by the NPTEL program, the IEM UEM group is
                  recognized for its industry-focused education, fostering a
                  culture of innovation, discipline, and excellence. With robust
                  placement support, the group ensures promising career starts,
                  consistently securing 1 to 2 job offers per student.
                </p>
                <ul className="facts" aria-label="Event facts">
                  <li>30 hours</li>
                  <li>6 tracks</li>
                  <li>UEM Kolkata</li>
                </ul>
              </article>
            </div>
          </div>
        </div>
        <div className="bookSparks" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 37) % 97) + "%",
                top: ((i * 23) % 91) + "%",
                animationDelay: -i * 0.43 + "s",
              }}
            />
          ))}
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
export function Timeline() {
  const pending = milestones.length === 0;
  const path = pending
    ? "M2 60 C26 2 74 2 98 60"
    : "M50 0 " +
      milestones
        .map((_, i) => (i % 2 ? "c50 38 50 62 0 100" : "c-50 38 -50 62 0 100"))
        .join(" ");
  const current = activeIndex(milestones, activeId);
  return (
    <section className="chapter" id="timeline">
      <div className="dial" aria-hidden="true" />
      <ArtifactClips group="time" />
      <Title name="timeline" label="03 / The journey begins" />
      <div className="journey" data-pending={pending}>
        {pending && (
          <div className="observatory">
            {[0, 1].map((i) => (
              <div key={i} className="timepiece" aria-hidden="true">
                <img
                  loading="lazy"
                  alt=""
                  width="230"
                  height="230"
                  src={"/assets/art/time" + i + ".webp"}
                  style={{
                    clipPath: artifactClip("/assets/art/time" + i + ".webp"),
                  }}
                />
              </div>
            ))}
            <ClockMoth />
            <div className="notice">
              <small>Official schedule pending</small>
              <p>Event dates and milestones will appear here once confirmed.</p>
            </div>
          </div>
        )}
        <div className="guide" aria-hidden="true">
          <i />
          <svg
            viewBox={"0 0 100 " + Math.max(milestones.length, 1) * 100}
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d={path}
              pathLength="1"
              stroke="#9a8bb9"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={path}
              stroke="#ffd365"
              vectorEffect="non-scaling-stroke"
              strokeWidth="1.6"
            />
          </svg>
          {[0, 1, 2, 3].map((i) => (
            <b key={i} />
          ))}
        </div>
        {!pending && (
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
                  <span className="number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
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
                    style={{ clipPath: artifactClip(icon) }}
                  />
                )}
              </li>
            ))}
          </ol>
        )}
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
        <PrizeChest index={i} />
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
        intro="Open a chest to see the prize for each place."
      />
      <div className="masonry" aria-hidden="true" />
      <div className="vaultDust" aria-hidden="true" />
      <div className="grid">
        {["First", "Second", "Third"].map((rank, i) => (
          <Treasure key={rank} i={i} rank={rank} />
        ))}
      </div>
    </section>
  );
}
const campusMap = "/assets/art/uem-new-town.webp";

export function Grounds() {
  const [zoom, setZoom] = useState(1);
  function showMap() {
    setZoom(1);
    document.querySelector<HTMLDialogElement>("#atlas")?.showModal();
  }
  return (
    <section className="scene" id="grounds">
      <span id="venue" tabIndex={-1} />
      <div className="pin grounds">
        <Title
          name="map"
          label="05 / Find your way"
          intro="University of Engineering and Management, New Town, Kolkata"
        />
        <div className="desk" aria-hidden="true" />
        <div className="scroll">
          <div className="paper">
            <img
              loading="lazy"
              src={campusMap}
              width="1564"
              height="1006"
              alt="Illustrated map of New Town, Kolkata, with UEM marked by a red seal south of New Town Road, near Karigari Bhawan."
            />
            <svg viewBox="0 0 782 503" className="route" aria-hidden="true">
              <path
                d="M152 98L365 219"
                stroke="#6b2717"
                strokeWidth="2"
                strokeDasharray="3 6"
                fill="none"
              />
              {Array.from({ length: 14 }, (_, i) => (
                <g
                  key={i}
                  transform={
                    "translate(" +
                    (161 + i * 15) +
                    " " +
                    (102 + i * 8.5 + (i % 2 ? 3 : -3)) +
                    ") rotate(118)"
                  }
                  style={{ animationDelay: i * 0.19 + "s" }}
                >
                  <ellipse rx="2.4" ry="4" />
                  <circle cy="6" r="1.7" />
                </g>
              ))}
            </svg>
            <div className="campusLift" aria-hidden="true" />
            <button
              className="hit"
              aria-label="UEM Kolkata venue information"
              aria-haspopup="dialog"
              onClick={() =>
                document
                  .querySelector<HTMLDialogElement>("#campus")
                  ?.showModal()
              }
            />
          </div>
          <span className="rod rod0" aria-hidden="true" />
          <span className="rod rod1" aria-hidden="true" />
        </div>
        <div className="mapLinks">
          <a
            className="directions"
            href={campusMap}
            aria-haspopup="dialog"
            onClick={(e) => {
              if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
                e.preventDefault();
                showMap();
              }
            }}
            target="_blank"
            rel="noopener noreferrer"
          >
            View full map
          </a>
          <a
            className="directions"
            href={event.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Directions to UEM Kolkata ↗
          </a>
        </div>
        <small>Illustrative map · Not to scale</small>
      </div>
      <Modal id="campus" title="UEM Kolkata">
        <p>University of Engineering and Management, New Town, Kolkata</p>
        <a
          className="directions"
          href={event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Directions to UEM Kolkata ↗
        </a>
      </Modal>
      <Modal id="atlas" title="UEM New Town">
        <div className="zoom">
          <button
            aria-label="Zoom out"
            disabled={zoom === 1}
            onClick={() => setZoom(zoom - 0.5)}
          >
            −
          </button>
          <output>{zoom * 100}%</output>
          <button
            aria-label="Zoom in"
            disabled={zoom === 4}
            onClick={() => setZoom(zoom + 0.5)}
          >
            +
          </button>
          <a href={campusMap} target="_blank" rel="noopener noreferrer">
            Original ↗
          </a>
        </div>
        <div
          className="mapViewport"
          role="region"
          aria-label="Scrollable map"
          tabIndex={0}
        >
          <img
            loading="lazy"
            alt="Illustrated UEM campus south of New Town Road in Kolkata"
            style={{ width: zoom * 100 + "%" }}
            src={campusMap}
          />
        </div>
        <p>Illustrative map · Not to scale</p>
      </Modal>
    </section>
  );
}
