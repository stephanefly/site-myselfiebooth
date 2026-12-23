import TemplatePersonalization from "./TemplatePersonalization";
import Navbar from "./Navbar";
import PreFooter from "./PreFooter";
import Footer from "./Footer";
import Meta from "./Meta";
import MobileQuoteBar from "./MobileQuoteBar";
import AnalyticsEvents from "./AnalyticsEvents";
import AnalyticsConsent from "./AnalyticsConsent";
import Breadcrumbs from "./Breadcrumbs";

const Layout = ({ children, metaProps, showPreFooter = true, showTemplatePersonalization = true, quoteFormUrl }) => {
  return (
    <>
      <Meta {...metaProps} />
      <AnalyticsConsent />
      <AnalyticsEvents />
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <Navbar quoteFormUrl={quoteFormUrl} />
      <Breadcrumbs />
      <main id="contenu">{children}{showTemplatePersonalization && <TemplatePersonalization />}</main>
      {showPreFooter && <PreFooter quoteUrl={quoteFormUrl} />}
      <Footer />
      <MobileQuoteBar quoteFormUrl={quoteFormUrl} />
    </>
  );
};

export default Layout;
