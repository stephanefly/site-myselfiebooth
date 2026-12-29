import Layout from "../Layout";
import { blogArticles } from "../../data/blogArticles";
import { absoluteUrl, siteConfig } from "../../data/site";

export default function BlogIndex() {
  return (
    <Layout

      showPreFooter={false}
      metaProps={{
        title: "Guides photobooth, IA, mariage et entreprise | MySelfieBooth",
        description:
          "Conseils pour choisir un photobooth classique ou IA, organiser un mariage, animer un salon et préparer une soirée d’entreprise.",
        ogTitle: "Les guides MySelfieBooth",
        ogDescription: "Comparez les animations photo et vidéo pour vos mariages, salons et soirées d’entreprise.",
        ogImage: blogArticles[0].image,
        ogUrl: absoluteUrl("/blog/"),
      }}
    >
      <div className="blog-page">
        <header className="blog-index-hero">
          <div className="blog-container">
            <p className="blog-eyebrow">Les guides MySelfieBooth</p>
            <h1>Comment choisir votre animation photo ?</h1>
            <p>Du choix de la borne au nombre de tirages, préparez votre mariage, votre salon ou votre soirée d’entreprise.</p>
          </div>
        </header>

        <section className="blog-index-list" aria-labelledby="articles-title">
          <div className="blog-container">
            <div className="blog-index-heading">
              <div>
                <p className="blog-eyebrow">Conseils</p>
                <h2 id="articles-title">Les derniers articles</h2>
              </div>
              <span>{blogArticles.length} guides pratiques</span>
            </div>

            <div className="blog-card-grid">
              {blogArticles.map((article, index) => (
                <article className={`blog-card ${index === 0 ? "is-featured" : ""}`} key={article.slug}>
                  <a className="blog-card-image" href={`/blog/${article.slug}/`} tabIndex={-1} aria-hidden="true">
                    <img className="blog-card-thumbnail" src={article.image} alt="" width="960" height="640" loading={index === 0 ? "eager" : "lazy"} decoding="async" />
                  </a>
                  <div className="blog-card-body">
                    <div className="blog-card-meta">
                      <span>{article.topic || article.category}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2><a href={`/blog/${article.slug}/`}>{article.title}</a></h2>
                    <p>{article.excerpt}</p>
                    <a className="blog-text-link" href={`/blog/${article.slug}/`}>Lire l'article</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="blog-index-cta" data-page-conclusion>
          <div className="blog-container">
            <p>Votre date est déjà fixée ?</p>
            <h2>Recevez une proposition adaptée à votre événement.</h2>
            <a href={siteConfig.quoteUrl}>Obtenir mon devis en 2 minutes</a>
          </div>
        </section>
      </div>
    </Layout>
  );
}
