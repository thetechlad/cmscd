import Layout from "@/components/Layout";
import Contact from "@/components/Contact";

const ContactPage = () => (
  <Layout title="Contact" description="Tell us about your project. A real person reads every message." path="/contact">
    <Contact asPage />
  </Layout>
);

export default ContactPage;
