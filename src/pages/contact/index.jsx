import Layout from "../../components/Layout";
import { breadcrumbJsonLd, siteConfig } from "../../data/site";
import styles from "../../styles/contact.module.css";

export default function Contact() {
  return (
    <Layout showPreFooter={false} metaProps={{
      title: "Contact MySelfieBooth | Paris & Île-de-France",
      description: "Contactez MySelfieBooth par téléphone ou e-mail. Pour votre événement, accédez à notre formulaire de demande de devis.",
      ogUrl: "/contact/",
      jsonLd: [breadcrumbJsonLd([{ label: "Accueil", href: "/" }, { label: "Contact", href: "/contact/" }])],
    }}>
      <section className={styles.page} data-contact-page>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>On en parle ?</p>
            <h1>Contactez MySelfieBooth</h1>
            <p className={styles.lead}>Une question sur nos animations ou sur un événement à venir ? Joignez notre équipe par téléphone ou par e-mail.</p>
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
              <p>Choisissez vos animations et indiquez les détails de votre événement dans le formulaire de devis.</p>
              <a href={siteConfig.quoteUrl} data-event="cta_quote_click">Demander un devis <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
