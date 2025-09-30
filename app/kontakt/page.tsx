import PageHeading from "@/components/common/page-heading";
import ContactForm from "@/components/form/contact-form";

export default function ContactPage() {
  return (
    <section>
      <PageHeading title="Kontaktirajte nas" showHomeLink />
      <div className="container">
        <ContactForm />
      </div>
    </section>
  );
}
