import { STEPS } from "../../content";
import { EditNoteIcon, ForumIcon, HeadphonesIcon } from "./icons";

const STEP_ICONS = [ForumIcon, EditNoteIcon, HeadphonesIcon];

export function HowItWorks() {
  return (
    <section className="how" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="how-title" className="h2">
            איך זה עובד
          </h2>
          <p className="lead">שלושה צעדים, ואתם עם שיר שנכתב מהסיפור שלכם.</p>
        </div>
        <ol className="how-steps">
          {STEPS.map((step, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <li key={step.title} className="how-step">
                <span className="how-num" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="how-card">
                  <Icon className="how-icon" aria-hidden="true" />
                  <h3 className="how-title">
                    <span className="sr-only">שלב {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="how-text">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
