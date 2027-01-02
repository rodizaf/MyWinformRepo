import type { ComponentType, SVGProps } from "react";
import type { LandingContent, UseIcon } from "../../content-pages";
import {
  CakeIcon,
  CelebrationIcon,
  CheckIcon,
  CoffeeIcon,
  DoorIcon,
  FamilyIcon,
  GiftIcon,
  HeartIcon,
  MusicIcon,
  SlideshowIcon,
} from "./icons";

const USE_ICONS: Record<UseIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  entrance: DoorIcon,
  screening: SlideshowIcon,
  gift: GiftIcon,
  birthday: CakeIcon,
  family: FamilyIcon,
  anytime: HeartIcon,
  surprise: CelebrationIcon,
  dance: MusicIcon,
  morning: CoffeeIcon,
};

/** Who gives the song to whom: a short plain list, one line of text each. */
export function SongGivers({ title, lead, items }: NonNullable<LandingContent["who"]>) {
  return (
    <section className="who" id="who" aria-labelledby="who-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="who-title" className="h2">
            {title}
          </h2>
          <p className="lead">{lead}</p>
        </div>
        <ul className="who-list">
          {items.map((item) => (
            <li key={item.title}>
              <h3 className="use-title">{item.title}</h3>
              <p className="use-text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Three or four moments in which this visitor would play the song. */
export function SongUses({ title, lead, items }: LandingContent["uses"]) {
  return (
    <section className="use" id="uses" aria-labelledby="uses-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="uses-title" className="h2">
            {title}
          </h2>
          <p className="lead">{lead}</p>
        </div>
        <ul className={`use-grid${items.length === 4 ? " use-grid--four" : ""}`}>
          {items.map((item) => {
            const Icon = USE_ICONS[item.icon];
            return (
              <li key={item.icon} className="use-card">
                <Icon className="use-icon" aria-hidden="true" />
                <div>
                  <h3 className="use-title">{item.title}</h3>
                  <p className="use-text">{item.text}</p>
                  {item.link ? (
                    <a href={item.link.href} className="use-link">
                      {item.link.label}
                    </a>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** What to tell us: a short list the visitor can answer in one voice message. */
export function StoryList({ title, lead, items, tip }: LandingContent["story"]) {
  return (
    <section className="tell" id="story" aria-labelledby="story-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="story-title" className="h2">
            {title}
          </h2>
          <p className="lead">{lead}</p>
        </div>
        <ul className="tell-list">
          {items.map((item) => (
            <li key={item}>
              <CheckIcon className="tell-check" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="tell-tip">{tip}</p>
      </div>
    </section>
  );
}
