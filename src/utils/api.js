const API_URL = "http://localhost:5000";

export const api = {
  // ---------------------
  // Productos
  // ---------------------
  async getProducts() {
    const res = await fetch(`${API_URL}/products`);
    if (!res.ok) throw new Error("Error cargando productos");
    return res.json();
  },

  // ---------------------
  // FAQs
  // ---------------------
  async getFaqs() {
    // las trae ordenadas de más nuevas a más antiguas
    const res = await fetch(`${API_URL}/faqs?_sort=createdAt&_order=desc`);
    if (!res.ok) throw new Error("Error cargando FAQs");
    return res.json();
  },

  async addFaq(faq) {
    const res = await fetch(`${API_URL}/faqs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...faq,
        question: faq.question.trim(),
        answer: faq.answer.trim(),
        createdAt: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error("Error guardando FAQ");
    return res.json();
  },

  // ---------------------
  // Contactos / Leads
  // ---------------------
  async saveContact(contact) {
    const res = await fetch(`${API_URL}/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...contact,
        createdAt: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error("Error guardando contacto");
    return res.json();
  },
};
