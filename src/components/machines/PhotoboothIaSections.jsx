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

export function PromoLink({ videoRef }) {
  function playPromo(event) {
    const video = videoRef.current;
    if (!video || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    video.focus({ preventScroll: true });
    video.scrollIntoView({ block: "center", behavior: "instant" });
    video.play().catch(() => {
      // Native controls stay available when the browser blocks playback.
    });
  }

  return (
    <a className={ia.playPromo} href="#video-ia" onClick={playPromo} aria-controls="video-ia">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M3 1.5v13L14 8z" />
      </svg>
      Voir les réactions · 30 s
    </a>
  );
}

export function PhotoboothIaVideo({ videoRef }) {
  const played = useRef(false);

  function trackPlay() {
    if (played.current) return;
    played.current = true;
    trackInteraction("photobooth_ia_video_play");
  }

  return (
    <section id="demonstration" className={`marketing-machine ${styles.section}`}>
      <div className={`${styles.wrap} ${ia.demo}`}>
        <div className={ia.demoIntro}>
          <Heading eyebrow="Film promotionnel · 30 secondes">{photoboothIaVideo.title}</Heading>
          <div id="description-video-ia" className={ia.copy}>
            <p>{photoboothIaVideo.description}</p>
          </div>
        </div>
        <video ref={videoRef} id="video-ia" controls playsInline preload="none" width="540" height="960"
          poster={photoboothIaVideo.poster} onPlay={trackPlay}
          onEnded={() => trackInteraction("photobooth_ia_video_complete")}
          aria-label={photoboothIaVideo.title} aria-describedby="description-video-ia">
          <source src={photoboothIaVideo.webm} type="video/webm" />
          <source src={photoboothIaVideo.mp4} type="video/mp4" />
          <a href={photoboothIaVideo.mp4}>Voir la vidéo au format MP4</a>
        </video>
        <div className={ia.demoActions}>
          <a className={styles.primary} href={photoboothIa.bookingUrl}
            data-event="cta_quote_click" data-event-label="Photobooth IA – film promotionnel">
            Demander un devis Photobooth IA
          </a>
          <nav className={ia.jumpLinks} aria-label="Préparer la location du photobooth IA">
            <a href="#evenements-ia">Entreprise ou mariage</a>
            <a href="#myselfiestudio">Comment ça marche</a>
            <a href="#formules">Tarif et installation</a>
          </nav>
        </div>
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
      <section id="evenements-ia" className={`marketing-machine ${styles.section}`}>
        <div className={styles.wrap}>
          <Heading eyebrow="Votre événement">Quel photobooth IA choisir pour vos invités ?</Heading>
          <div className={styles.offerGrid}>
            <div className={ia.copy}>
              <h3>Salons et soirées d’entreprise</h3>
              <p>Pour un lancement, partez d’un élément de la campagne. Une couleur et un décor peuvent transformer chaque visiteur en personnage de votre affiche. Réservez une zone du cadre au logo pour qu’il reste lisible sur le tirage.</p>
              <p>Sur un stand, prévoyez un exemple visible depuis l’allée et une sélection courte de styles. Pour un gala, proposez plusieurs univers inspirés du thème de la soirée.</p>
              <a className={styles.textLink} href="/evenements/corporates/">Voir les options de personnalisation pour les entreprises</a>
            </div>
            <div className={ia.copy}>
              <h3>Mariages et anniversaires</h3>
              <p>Imaginez vos proches au bal dans le château de votre réception ou en tête d’affiche d’une comédie romantique. Choisissez une palette commune pour que les portraits forment une collection dans votre livre d’or.</p>
              <p>Si les invités veulent garder leur photo et en coller une dans l’album, demandez deux exemplaires par passage dès le devis.</p>
              <a className={styles.textLink} href="/evenements/mariages/">Préparer l’animation photo de votre mariage</a>
            </div>
          </div>
          <p className={ia.guide}><a href="/blog/photobooth-ia-ou-classique/">Photobooth IA ou classique ? Comparer les rendus et calculer le rythme de passage</a></p>
        </div>
      </section>
      <section id="univers-ia" className={`marketing-machine ${styles.section}`}>
        <div className={styles.wrap}>
          <Heading eyebrow="Illustrations IA" text="Une même pose peut devenir un portrait de manga au milieu de lanternes, une affiche rétro sur un toit de Paris ou un tableau dans un château. On combine le décor, l’époque, la tenue, les couleurs et le style pour créer des possibilités presque infinies.">
            Comment personnaliser vos portraits IA ?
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
          <Heading eyebrow="De la prise de vue au portrait">Comment fonctionne le photobooth IA avec MySelfieStudio® ?</Heading>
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
              <h3>Préparer l’installation en France</h3>
              <p>Nous étudions les locations à <a href="/paris/">Paris</a> et en Île-de-France, à <a href="/lyon/">Lyon</a>, à <a href="/rouen/">Rouen</a> et en Normandie. Ailleurs en France, communiquez-nous la ville et la date pour vérifier la disponibilité et les frais de déplacement.</p>
              <p>Avant de choisir l’emplacement, repérez les prises, l’accès pour le montage et l’espace où les invités pourront récupérer leur portrait sans gêner la prise de vue suivante. Nous vérifions avec vous les besoins de connexion selon le dispositif.</p>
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
