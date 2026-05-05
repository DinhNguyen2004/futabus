import React from "react";
import InfoContact from "../components/Contact/InfoContact";
import ContactForm from "../components/Contact/ContactForm";

const ContactPage = () => {
  return (
    <div className="layout flex flex-col gap-12 pb-12 pt-8 text-base text-black sm:flex-row">
      {/* left */}
      <InfoContact />
      <ContactForm />
    </div>
  );
};

export default ContactPage;
