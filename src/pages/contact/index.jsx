import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import { machines } from "../../data/catalog";
import { breadcrumbJsonLd, siteConfig } from "../../data/site";
import { contactAccessKey, contactEndpoint, contactSubject, contactThanksUrl, sendContact } from "../../lib/contactForm.mjs";
import styles from "../../styles/contact.module.css";

const quoteProducts = machines.filter(({ key }) => !["packvip", "personnalise"].includes(key));

export default function Contact() {
  const { isReady, query } = useRouter();
  const [status, setStatus] = useState("idle");
  const [selected, setSelected] = useState([]);
  const preselection = query.prestations;
  const sending = useRef(false);
  const notice = useRef(null);

  useEffect(() => {
    if (!isReady) return;
    const requested = [preselection].flat().filter(Boolean).flatMap((value) => value.split(","));
    setSelected(quoteProducts.filter(({ key }) => requested.includes(key)).map(({ key }) => key));
  }, [isReady, preselection]);

  useEffect(() => {
    if (status === "sent" || status === "error") notice.current?.focus();
  }, [status]);

  async function submit(event) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    sending.current = true;
    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    try {
      await sendContact(data, { signal: controller.signal });
      form.reset();
      setSelected([]);
      setStatus("sent");
    } catch {
      setStatus("error");
      return;
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
    }
    window.mySelfieBoothTrack?.("generate_lead", {
      form_id: "formulaire-devis",
      ...(selected.length > 0 && { products: selected.join(",") }),
    });
  }

  return (
    <Layout showPreFooter={false} metaProps={{
      title: "Demande de devis photobooth à Paris | MySelfieBooth",
      description: "Demandez un devis Photobooth, Photobooth IA, miroir photo, vidéo 360 ou Vogue Booth. Indiquez vos prestations et présentez votre événement.",
      ogUrl: "/contact/",
      jsonLd: [breadcrumbJsonLd([{ label: "Accueil", href: "/" }, { label: "Contact", href: "/contact/" }])],
    }}>
      <section className={styles.page} data-contact-page>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>On en parle ?</p>
            <h1>Demandez un devis photobooth</h1>
            <p className={styles.lead}>Pour un mariage, un anniversaire ou un événement d’entreprise, décrivez votre projet. Notre équipe vérifie les disponibilités et vous répond par e-mail pour préparer votre devis.</p>
            <div className={styles.contactMethods}>
              <a className={styles.contactMethod} href={siteConfig.phoneHref} data-event="phone_click">
                <span className={styles.contactIcon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2-2-5Z" /></svg></span>
                <span className={styles.contactDetails}><span className={styles.contactLabel}>Par téléphone</span><span className={styles.phone}>{siteConfig.phoneLabel}</span></span>
                <span className={styles.contactArrow} aria-hidden="true">↗</span>
              </a>
              <a className={styles.contactMethod} href={`mailto:${siteConfig.email}`}>
                <span className={styles.contactIcon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg></span>
                <span className={styles.contactDetails}><span className={styles.contactLabel}>Par e-mail</span><span className={styles.email}>{siteConfig.email}</span></span>
                <span className={styles.contactArrow} aria-hidden="true">↗</span>
              </a>
            </div>
            <p className={styles.area}>À Paris et dans toute l’Île-de-France.</p>
            <div className={styles.quote}>
              <p>Vous savez déjà quelles animations et options vous voulez ?</p>
              <a href={siteConfig.quoteUrl}>Composer ma demande détaillée <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div id="formulaire-devis" className={styles.panel}>
            <h2 id="titre-formulaire-devis">Formulaire de demande de devis</h2>
            <p className={styles.hint}>Votre nom, votre e-mail et une courte description suffisent. La date et le lieu peuvent être précisés plus tard.</p>
            <form action={contactEndpoint} method="post" onSubmit={submit} aria-labelledby="titre-formulaire-devis" aria-busy={status === "sending"}>
              <input type="hidden" name="access_key" value={contactAccessKey} />
              <input type="hidden" name="subject" value={contactSubject} />
              <input type="hidden" name="from_name" value="MySelfieBooth" />
              <input type="hidden" name="redirect" value={contactThanksUrl} />
              <fieldset disabled={status === "sending"} className={styles.fields}>
                <div className={styles.row}>
                  <label htmlFor="contact-name">Votre nom <span aria-hidden="true">*</span><input id="contact-name" name="name" autoComplete="name" maxLength={100} required /></label>
                  <label htmlFor="contact-email">Votre e-mail <span aria-hidden="true">*</span><input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required /></label>
                </div>
                <div className={styles.row}>
                  <label htmlFor="contact-phone">Téléphone <span>(facultatif)</span><input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
                  <label htmlFor="contact-date">Date de l’événement <span>(facultatif)</span><input id="contact-date" name="event_date" type="date" /></label>
                </div>
                <div className={styles.row}>
                  <label htmlFor="contact-city">Ville ou lieu <span>(facultatif)</span><input id="contact-city" name="city" autoComplete="address-level2" maxLength={120} /></label>
                  <label htmlFor="contact-company">Entreprise ou agence <span>(facultatif)</span><input id="contact-company" name="company" autoComplete="organization" maxLength={120} /></label>
                </div>
                <fieldset className={styles.products}>
                  <legend>Prestations souhaitées <span>(facultatif)</span></legend>
                  <div className={styles.productChoices}>
                    {quoteProducts.map(({ key, name }) => (
                      <label key={key}>
                        <input type="checkbox" name={`prestation_${key}`} value={name}
                          checked={selected.includes(key)}
                          onChange={(event) => {
                            const { checked } = event.currentTarget;
                            setSelected((choices) => checked ? [...choices, key] : choices.filter((choice) => choice !== key));
                          }} />
                        {name}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label htmlFor="contact-message">Votre événement <span aria-hidden="true">*</span><textarea id="contact-message" name="message" rows={5} maxLength={5000} required placeholder="Ex. soirée d’entreprise, 120 invités, photobooth avec tirages et logo." /></label>
                <input className={styles.trap} type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <p className={styles.privacy}>Vos informations servent à répondre à votre demande. <a href="/privacy-policy/">Politique de confidentialité</a></p>
                <button className={styles.button} type="submit">{status === "sending" ? "Envoi en cours…" : "Envoyer ma demande de devis"}</button>
              </fieldset>
              {status === "sent" && <div ref={notice} tabIndex={-1} role="status" className={styles.notice}>Votre demande a bien été transmise. Nous reviendrons vers vous par e-mail.</div>}
              {status === "error" && <div ref={notice} tabIndex={-1} role="alert" className={styles.notice}>Nous n’avons pas pu confirmer l’envoi. Votre texte est conservé : réessayez, ou écrivez à <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.</div>}
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}
