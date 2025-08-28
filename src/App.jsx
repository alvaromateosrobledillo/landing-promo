import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CallMeBanner from "./components/CallMeBanner";
import LeadModal from "./components/LeadModal";
import Products from "./components/Products";
import Faq from "./components/Faq";

export default function App() {
  const [leadOpen, setLeadOpen] = useState(false);
  const [planForLead, setPlanForLead] = useState(null);
  const [prefill, setPrefill] = useState(null);

  return (
    <>
      <Header />

      <Hero
        onCallMe={() => {
          setPlanForLead(null);
          setPrefill(null);
          setLeadOpen(true);
        }}
      />
      <section id="form" className="container py-5">
        <CallMeBanner
          onCall={(data) => {
            setPrefill(data);
            setPlanForLead(null);
            setLeadOpen(true);
          }}
        />
      </section>

      <Products
        onSelect={(p) => {
          setPlanForLead(p);
          setPrefill(null);
          setLeadOpen(true);
        }}
      />

      <Faq />

      <LeadModal
        open={leadOpen}
        onClose={() => setLeadOpen(false)}
        plan={planForLead}
        prefill={prefill}
      />

      <footer className="border-top py-4 mt-5">
        <div className="container d-flex justify-content-between">
          <span className="small">© 2025 Promo</span>
          <a className="small" href="#">
            Bases legales
          </a>
        </div>
      </footer>
    </>
  );
}
