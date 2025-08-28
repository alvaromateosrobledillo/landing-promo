import { useState } from "react";

export default function CallMeBanner({ onCall }) {
  const [phone, setPhone] = useState("");
  const [zip, setZip] = useState("");

  return (
    <section className="container callme-wrap">
      <div className="callme-card">
        <div className="callme-left">
          <h2 className="callme-title">
            ¿Te llamamos?
            <br />
            <span className="callme-free text-danger">Es GRATIS</span>
          </h2>
        </div>

        <div className="callme-right">
          <form
            className="callme-form"
            onSubmit={(e) => {
              e.preventDefault();
              onCall?.({ phone: phone.trim(), zip: zip.trim() });
            }}
          >
            <input
              className="form-control callme-input"
              placeholder="Tu teléfono aquí"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <input
              className="form-control callme-input"
              placeholder="Tu código postal aquí"
              value={zip}
              onChange={(e) =>
                setZip(e.target.value.replace(/\D+/g, "").slice(0, 5))
              }
              required
            />

            <div className="text-end">
              <button className="btn btn-pill-black">LLÁMAME AHORA</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
