import PageHeading from "@/components/common/page-heading";
import ContactForm from "@/components/form/contact-form";
import { metaContact } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = metaContact();

export default function ContactPage() {
  return (
    <section className="pb-[80px]">
      <PageHeading title="Kontaktirajte nas" showHomeLink />
      <div className="container">
        <ContactForm />
      </div>
    </section>
  );
}
