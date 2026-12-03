import useCountdown from "../hooks/useCountdown.js";

const R = 136;
const CIRC = 2 * Math.PI * R;
const SMALL = [["hours", "Hours"], ["minutes", "Minutes"], ["seconds", "Seconds"]];

export default function Countdown({ target }) {
  const c = useCountdown(target);
  let body;
  if (c.status === "invalid") {
    body = <p className="status">The wedding date will be announced soon.</p>;
  } else if (c.status === "completed") {
    body = <p className="status">{c.alreadyPast ? "We are married!" : "The day is here!"}</p>;
  } else {
    body = (
      <div className="countdown" role="timer">
        <div className="ringwrap">
          <svg viewBox="0 0 300 300" aria-hidden="true" focusable="false">
            <circle className="track" cx="150" cy="150" r={R} />
            <circle
              className="prog" cx="150" cy="150" r={R}
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC * (1 - c.seconds / 60)}
              style={c.seconds === 59 ? { transition: "none" } : undefined}
            />
          </svg>
          <div className="center">
            <span className="days">{c.days}</span>
            <span className="label">Days</span>
          </div>
        </div>
        <div className="hms">
          {SMALL.map(([key, label]) => (
            <div key={key}>
              <span key={c[key]} className="value tick">{String(c[key]).padStart(2, "0")}</span>
              <span className="label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <section className="section" aria-labelledby="count-h">
      <h2 id="count-h" className="sub">Counting down to our special day</h2>
      {body}
    </section>
  );
}