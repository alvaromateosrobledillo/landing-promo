import { useState } from "react";
import { api } from "../utils/api";

export default function LeadModal({ open, onClose, plan, prefill }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false); 

  if (!open) return null;

  return (
    <>
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        aria-modal="true"
        role="dialog"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {plan ? `Contratar: ${plan.name}` : "Llámame ahora"}
              </h5>
              <button className="btn-close" onClick={onClose} />
            </div>

            <div className="modal-body">
              {(prefill?.phone || prefill?.zip) && (
                <div className="alert alert-light small">
                  <strong>Revisa tus datos:</strong>{" "}
                  {prefill?.phone ? `Tel: ${prefill.phone}` : ""}{" "}
                  {prefill?.zip ? `· CP: ${prefill.zip}` : ""}
                </div>
              )}

              {success && (
                <div className="alert alert-success py-2">
                  ¡Gracias! Te llamamos enseguida.
                </div>
              )}

              {!success && (
                <form
                  className="vstack gap-3"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setLoading(true);
                    const fd = new FormData(e.currentTarget);
                    const payload = {
                      planId: (plan?.id || "callme").toString(),
                      name: (fd.get("name") || "").toString().trim(),
                      phone: (fd.get("phone") || "").toString().trim(),
                      zip: (fd.get("zip") || "").toString().trim(),
                      email: (fd.get("email") || "").toString().trim() || null,
                      createdAt: new Date().toISOString(),
                    };
                    await api.saveContact(payload);
                    setLoading(false);
                    setSuccess(true); 
                  }}
                >
                  <input
                    name="name"
                    className="form-control"
                    placeholder="Nombre"
                  />

                  <input
                    name="phone"
                    className="form-control"
                    placeholder="Teléfono *"
                    required
                    pattern="[0-9()+ ]{6,}"
                    title="Mínimo 6 caracteres: números, espacios, +, ()"
                    defaultValue={prefill?.phone || ""}
                  />

                  <input
                    name="zip"
                    className="form-control"
                    placeholder="Código postal *"
                    required
                    inputMode="numeric"
                    maxLength={5}
                    pattern="\d{5}"
                    title="Introduce 5 dígitos (ej: 28011)"
                    defaultValue={prefill?.zip || ""}
                    onInput={(e) => {
                      const t = e.currentTarget;
                      const onlyDigits = t.value
                        .replace(/\D+/g, "")
                        .slice(0, 5);
                      t.value = onlyDigits;
                    }}
                  />

                  <input
                    name="email"
                    type="email"
                    className="form-control"
                    placeholder="Email (opcional)"
                  />

                  <button className="btn btn-primary" disabled={loading}>
                    {loading ? "Enviando..." : "ENVIAR"}
                  </button>
                </form>
              )}

              {plan && (
                <div className="mt-3 small text-muted">
                  Producto seleccionado: <strong>{plan.name}</strong> —{" "}
                  {plan.price} {plan.period}
                </div>
              )}

              <p className="mt-3 small text-muted">
                Al enviar aceptas la política de privacidad y las bases de la
                promoción.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" onClick={onClose} />
    </>
  );
}
