export default function WeddingDate({ target, timeZone, showTime }) {
  if (target === null) return null;
  const date = new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone }).format(target);
  const time = showTime ? new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone }).format(target) : null;
  return (
    <section className="section" aria-labelledby="date-h">
      <h2 id="date-h" className="sub">Save the date</h2>
      <p className="date"><time dateTime={new Date(target).toISOString()}>{date}</time></p>
      {time && <p className="time">{time}</p>}
    </section>
  );
}
