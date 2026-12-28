import type { ComponentType, SVGProps } from "react";
import type { LandingContent, UseIcon } from "../../content-pages";
import {
  CakeIcon,
  CheckIcon,
  DoorIcon,
  FamilyIcon,
  GiftIcon,
  HeartIcon,
  SlideshowIcon,
} from "./icons";

const USE_ICONS: Record<UseIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  entrance: DoorIcon,
  screening: SlideshowIcon,
  gift: GiftIcon,
  birthday: CakeIcon,
  family: FamilyIcon,
  anytime: HeartIcon,
};

/** Three moments in which this visitor would play the song. */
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
        <ul className="use-grid">
          {items.map((item) => {
            const Icon = USE_ICONS[item.icon];
            return (
              <li key={item.icon} className="use-card">
                <Icon className="use-icon" aria-hidden="true" />
                <div>
                  <h3 className="use-title">{item.title}</h3>
                  <p className="use-text">{item.text}</p>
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
