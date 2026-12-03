export default function ClosingMessage({ message, venueName }) {
  return (
    <section className="section" aria-labelledby="close-h">
      <h2 id="close-h" className="sub">Join us</h2>
      {venueName && <p className="venue">{venueName}</p>}
      <p className="intro">{message}</p>
    </section>
  );
}
