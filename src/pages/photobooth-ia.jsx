import { useRef } from "react";
import MachinePage from "../components/machines/MachinePage";
import PhotoboothIaSections, { PhotoboothIaVideo, PromoLink } from "../components/machines/PhotoboothIaSections";

export default function PhotoboothIaPage() {
  const videoRef = useRef(null);
  return (
    <MachinePage
      machineKey="photobooth-ia"
      heroAction={<PromoLink videoRef={videoRef} />}
      afterHero={<PhotoboothIaVideo videoRef={videoRef} />}
    >
      <PhotoboothIaSections />
    </MachinePage>
  );
}
