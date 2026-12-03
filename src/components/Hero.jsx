import CoupleIllustration from "./CoupleIllustration.jsx";

export default function Hero({ partnerOne, partnerTwo, announcement, intro }) {
  return (
    <header className="section hero">
      <p className="lead">{announcement}</p>
      <h1 className="names">
        <span>{partnerOne}</span>
        <span className="amp" aria-hidden="true">&amp;</span>
        <span className="sr-only"> and </span>
        <span>{partnerTwo}</span>
      </h1>
      <p className="intro">{intro}</p>
      <CoupleIllustration />
    </header>
  );
}
