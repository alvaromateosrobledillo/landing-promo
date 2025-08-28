export default function Hero() {
  return (
    <header
      className="hero-landing d-flex align-items-end"
      style={{ backgroundImage: "url('/hero.png')" }}
    >
      <div className="container position-relative z-1 py-5">
        <h1 className="hero-title">Promo Amigo</h1>
        <p className="hero-sub">Trae a tus amigos y continúa ahorrando</p>
      </div>
      <div className="hero-divider"></div>
    </header>
  );
}
