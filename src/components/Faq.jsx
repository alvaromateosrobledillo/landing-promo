import { useEffect, useState } from "react";
import { api } from "../utils/api";
import AddFaqModal from "./AddFaqModal";

export default function Faq() {
  const [faqs, setFaqs] = useState([]);
  const [openId, setOpenId] = useState(null);
  const [addOpen, setAddOpen] = useState(false);

  useEffect(() => {
    api
      .getFaqs()
      .then(setFaqs)
      .catch(() => setFaqs([]));
  }, []);

  return (
    <section id="faq" className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4 m-0">Preguntas frecuentes</h2>
        <button
          className="btn btn-outline-primary btn-sm"
          onClick={() => setAddOpen(true)}
        >
          + Añadir
        </button>
      </div>

      <div className="faq-list">
        {faqs.map((f) => (
          <div
            key={f.id}
            className={`faq-item ${openId === f.id ? "open" : ""}`}
            onClick={() => setOpenId(openId === f.id ? null : f.id)}
          >
            <div className="faq-question">
              <span>{f.question}</span>
              <span className="faq-icon">{openId === f.id ? "▲" : "▼"}</span>
            </div>
            {openId === f.id && <div className="faq-answer">{f.answer}</div>}
          </div>
        ))}
      </div>

      <AddFaqModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onCreate={async (faq) => {
          await api.addFaq(faq);
          const all = await api.getFaqs();
          setFaqs(all);
        }}
      />
    </section>
  );
}
