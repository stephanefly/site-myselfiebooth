import MachinePage from "../components/machines/MachinePage";
import PhotoboothIaSections, { PhotoboothIaVideo } from "../components/machines/PhotoboothIaSections";

export default function PhotoboothIaPage() {
  return (
    <MachinePage machineKey="photobooth-ia" afterHero={<PhotoboothIaVideo />}>
      <PhotoboothIaSections />
    </MachinePage>
  );
}
