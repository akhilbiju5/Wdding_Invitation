import weddingDetails from "./config/weddingDetails.js";
import { getTargetTimestamp } from "./utils/time.js";
import Hero from "./components/Hero.jsx";
import WeddingDate from "./components/WeddingDate.jsx";
import Countdown from "./components/Countdown.jsx";
import ClosingMessage from "./components/ClosingMessage.jsx";

export default function App() {
  const d = weddingDetails;
  const target = getTargetTimestamp(d);
  return (
    <main>
      <Hero partnerOne={d.partnerOne} partnerTwo={d.partnerTwo} announcement={d.announcement} intro={d.intro} />
      <WeddingDate target={target} timeZone={d.timeZone} showTime={Boolean(d.weddingTime)} />
      <Countdown target={target} />
      <ClosingMessage message={d.closingMessage} venueName={d.venueName} />
    </main>
  );
}
