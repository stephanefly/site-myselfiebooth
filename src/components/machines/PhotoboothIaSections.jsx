import { useId, useRef, useState } from "react";
import {
  photoboothIa,
  photoboothIaComparisons,
  photoboothIaProjects,
  photoboothIaStyles,
  photoboothIaVideo,
} from "../../data/photoboothIa";
import { Heading } from "./MachinePage";
import styles from "./MachinePage.module.css";
import ia from "./PhotoboothIaSections.module.css";

const steps = [
  { title: "Prendre la pose", text: "La borne prend une photo. Le visage, l’expression et la pose servent de point de départ à la transformation." },
  { title: "Choisir un univers", text: "À l’écran, chaque invité sélectionne l’un des univers préparés pour l’événement." },
  { title: "Transformer le portrait", text: "MySelfieStudio® interprète la photo dans le style choisi. Un portrait peut changer de tenue, d’époque ou de décor, ou passer d’un rendu photo à un dessin." },
  { title: "Repartir avec sa création", text: "Le portrait est remis en numérique ou imprimé, selon la formule." },
];

function trackInteraction(name) {
  window.mySelfieBoothTrack?.(name, { product: photoboothIa.key, page_path: window.location.pathname });
}

function PortraitComparison({ pair }) {
  const control = useId();
  const [position, setPosition] = useState(50);
  const interacted = useRef(false);

  function move(event) {
    setPosition(Number(event.currentTarget.value));
    if (interacted.current) return;
    interacted.current = true;
    trackInteraction("photobooth_ia_compare");
  }

  return (
    <figure className={ia.comparison}>
      <div className={ia.frame} style={{ "--before-width": `${position}%` }}>
        <img src={pair.after.src} alt={pair.after.alt} width={pair.width} height={pair.height} loading="lazy" />
        <img className={ia.before} src={pair.before.src} alt={pair.before.alt} width={pair.width} height={pair.height} loading="lazy" />
        <span className={ia.divider} aria-hidden="true" />
      </div>
      <figcaption>{pair.title}</figcaption>
      <label htmlFor={control}>Comparer la photo originale et le rendu IA – {pair.title}</label>
      <input id={control} type="range" min="0" max="100" step="1" value={position} onChange={move}
        aria-valuetext={`${position} % de la photo originale visible`} />
    </figure>
  );
}

export function PhotoboothIaVideo() {
  const played = useRef(false);

  function trackPlay() {
    if (played.current) return;
    played.current = true;
    trackInteraction("photobooth_ia_video_play");
  }

  return (
    <section id="demonstration" className={`marketing-machine ${styles.section}`}>
      <div className={`${styles.wrap} ${ia.demo}`}>
        <div>
          <Heading eyebrow="Vidéo officielle · 30 secondes">{photoboothIaVideo.title}</Heading>
          <div id="description-video-ia" className={ia.copy}>
            <p>Regardez les invités prendre la pose, découvrir leur portrait transformé et réagir. La vidéo présente des rendus Miami, manga et cinéma.</p>
            <p>Le montage signale ses reconstitutions par la mention « Avant reconstitué par IA ».</p>
          </div>
        </div>
        <video controls playsInline preload="none" loading="lazy" width="540" height="960"
          poster={photoboothIaVideo.poster} onPlay={trackPlay}
          aria-label={photoboothIaVideo.title} aria-describedby="description-video-ia">
          <source src={photoboothIaVideo.webm} type="video/webm" />
          <source src={photoboothIaVideo.mp4} type="video/mp4" />
          <a href={photoboothIaVideo.mp4}>Voir la vidéo au format MP4</a>
        </video>
      </div>
    </section>
  );
}

export default function PhotoboothIaSections() {
  return (
    <>
      {photoboothIaComparisons.length > 0 && (
        <section id="avant-apres" className={`marketing-machine ${styles.section}`}>
          <div className={styles.wrap}>
            <Heading>Avant et après la transformation</Heading>
            <div className={ia.examples}>
              {photoboothIaComparisons.map((pair) => <PortraitComparison key={pair.before.src} pair={pair} />)}
            </div>
          </div>
        </section>
      )}
      <section id="univers-ia" className={`marketing-machine ${styles.section}`}>
        <div className={styles.wrap}>
          <Heading eyebrow="Illustrations IA" text="Une même pose peut devenir un portrait de manga au milieu de lanternes, une affiche rétro sur un toit de Paris ou un tableau dans un château. On combine le décor, l’époque, la tenue, les couleurs et le style pour créer des possibilités presque infinies.">
            Des univers à décliner à l’infini
          </Heading>
          <ul className={`${ia.examples} ${ia.worlds}`}>
            {photoboothIaStyles.map(({ name, description, image, alt }) => (
              <li key={name}>
                {image && (
                  <figure className={ia.worldImage}>
                    <img src={image} alt={alt} width="900" height="600" loading="lazy" decoding="async" />
                  </figure>
                )}
                <h3>{name}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="myselfiestudio" className={`marketing-machine ${styles.section} ${styles.light}`}>
        <div className={styles.wrap}>
          <Heading eyebrow="De la prise de vue au portrait">Comment fonctionne MySelfieStudio® ?</Heading>
          <figure className={ia.transformation}>
            <div className={ia.transformationImage}>
              <img src="/images/editorial-ai/photobooth-ia-transformation-portrait.webp"
                alt="Exemple fictif, à gauche un portrait en studio sur fond beige, à droite la même personne interprétée dans une illustration d’aventure en montagne"
                width="1080" height="720" loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <div className={ia.transformationLabels}><strong>Portrait de départ</strong><strong>Interprétation illustrée</strong></div>
              <p>Illustration IA d’une transformation fictive. La pose et les lunettes donnent le repère visuel, tandis que la tenue, le décor et le style changent.</p>
            </figcaption>
          </figure>
          <div className={styles.offerGrid}>
            <ol className={ia.steps}>
              {steps.map(({ title, text }) => <li key={title}><strong>{title}</strong><p>{text}</p></li>)}
            </ol>
            <div className={ia.copy}>
              <h3>Préparer les choix de vos invités</h3>
              <p>Avant l’événement, nous définissons ensemble la sélection qui sera proposée à la borne. Pour un mariage, cela peut être un bal d’époque et une affiche de cinéma. Pour une soirée d’entreprise, un décor futuriste décliné dans les couleurs de la marque peut côtoyer un style illustré.</p>
              <p>MySelfieStudio®, notre logiciel, permet de préparer des univers à partir du thème ou de la charte de l’événement. Les styles et les options sont convenus en amont selon la formule.</p>
              <a className={styles.textLink} href={photoboothIa.bookingUrl} data-event="cta_quote_click" data-event-label="Photobooth IA – univers personnalisé">Parler de mon événement</a>
            </div>
          </div>
        </div>
      </section>
      {photoboothIaProjects.length > 0 && (
        <section id="realisations-ia" className={`marketing-machine ${styles.section} ${styles.light}`}>
          <div className={styles.wrap}>
            <Heading>Nos réalisations Photobooth IA</Heading>
            <ul className={ia.examples}>
              {photoboothIaProjects.map(({ title, href, description }) => (
                <li key={href}><h3><a href={href}>{title}</a></h3><p>{description}</p></li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
