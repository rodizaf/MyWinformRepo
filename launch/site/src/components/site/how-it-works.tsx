import { STEPS } from "../../content";

export function HowItWorks() {
  return (
    <section className="how" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <h2 id="how-title" className="h2 how-h2">
          איך זה עובד
        </h2>
        <p className="lead how-lead">שלושה צעדים, ואתם עם שיר שנכתב מהסיפור שלכם.</p>
        <div className="how-track">
          <span className="how-staff" aria-hidden="true" />
          <ol className="how-steps">
            {STEPS.map((step, i) => (
              <li key={step.title} className="how-step">
                <span className="how-num" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="how-body">
                  <h3 className="how-title">
                    <span className="sr-only">שלב {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="how-text">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
