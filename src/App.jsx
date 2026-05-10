import { Routes, Route } from "react-router-dom";
import Layout from "./components/site/layout.jsx";
import Home from "./routes/index.jsx";
import About from "./routes/about.jsx";
import Services from "./routes/services.jsx";
import ServicesAi from "./routes/services.ai.jsx";
import ServicesApi from "./routes/services.api.jsx";
import ServicesApp from "./routes/services.app-development.jsx";
import ServicesErp from "./routes/services.erp-crm.jsx";
import ServicesSaas from "./routes/services.saas.jsx";
import ServicesUiUx from "./routes/services.ui-ux.jsx";
import ServicesWeb from "./routes/services.web-development.jsx";
import Portfolio from "./routes/portfolio.jsx";
import PortfolioSlug from "./routes/portfolio.$slug.jsx";
import Blog from "./routes/blog.jsx";
import BlogSlug from "./routes/blog.$slug.jsx";
import Pricing from "./routes/pricing.jsx";
import Contact from "./routes/contact.jsx";
import Careers from "./routes/careers.jsx";
import Team from "./routes/team.jsx";
import Technologies from "./routes/technologies.jsx";
import Testimonials from "./routes/testimonials.jsx";
import Faq from "./routes/faq.jsx";
import Support from "./routes/support.jsx";
import Privacy from "./routes/privacy.jsx";
import Terms from "./routes/terms.jsx";
import NotFound from "./routes/not-found.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/ai" element={<ServicesAi />} />
        <Route path="/services/api" element={<ServicesApi />} />
        <Route path="/services/app-development" element={<ServicesApp />} />
        <Route path="/services/erp-crm" element={<ServicesErp />} />
        <Route path="/services/saas" element={<ServicesSaas />} />
        <Route path="/services/ui-ux" element={<ServicesUiUx />} />
        <Route path="/services/web-development" element={<ServicesWeb />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:slug" element={<PortfolioSlug />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogSlug />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/team" element={<Team />} />
        <Route path="/technologies" element={<Technologies />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/support" element={<Support />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
