import { useState } from "react";

export default function AddFaqModal({ open, onClose, onCreate }) {
  const [loading, setLoading] = useState(false);
  if (!open) return null;

  return (
    <>
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        aria-modal="true"
        role="dialog"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Añadir pregunta</h5>
              <button className="btn-close" onClick={onClose} />
            </div>
            <div className="modal-body">
              <form
                className="vstack gap-3"
                onSubmit={async (e) => {
                  e.preventDefault();
                  setLoading(true);
                  const fd = new FormData(e.currentTarget);
                  const faq = {
                    question: fd.get("q")?.toString() || "",
                    answer: fd.get("a")?.toString() || "",
                  };
                  await onCreate(faq);
                  setLoading(false);
                  onClose();
                }}
              >
                <input
                  name="q"
                  required
                  className="form-control"
                  placeholder="Pregunta"
                />
                <textarea
                  name="a"
                  required
                  className="form-control"
                  placeholder="Respuesta"
                  rows="3"
                />
                <button className="btn btn-primary" disabled={loading}>
                  {loading ? "Guardando..." : "Guardar"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" onClick={onClose} />
    </>
  );
}
