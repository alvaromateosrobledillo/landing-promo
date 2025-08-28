import { useEffect, useState } from "react";
import { api } from "../utils/api";

export default function Products({ onSelect }) {
  const [products, setProducts] = useState(null);

  useEffect(() => {
    api
      .getProducts()
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  if (!products)
    return <div className="container py-5">Cargando productos…</div>;

  return (
    <section id="planes" className="products-section py-5">
      <div className="container">
        <div className="row g-4 justify-content-center">
          {products.map((p) => (
            <div
              key={p.id}
              className="col-12 col-md-6 col-lg-4 d-flex justify-content-center"
            >
              <article className="product-card">
                <div className="product-header">
                  <span className="fw-bold small text-uppercase">
                    {p.category}
                  </span>
                  <span className="text-warning">📱</span>
                </div>

                <div className="card-body text-center">
                  <h3>{p.name}</h3>
                  <hr />
                  <div className="price d-flex justify-content-center align-items-baseline">
                    <span className="price-number">{p.price}</span>
                    <small>€/Mes</small>
                  </div>
                  <p className="iva">IVA incl.</p>
                  <p className="permanencia">{p.note}</p>
                </div>

                <div className="card-footer bg-white border-0 text-center">
                  <button className="btn" onClick={() => onSelect(p)}>
                    LO QUIERO
                  </button>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
