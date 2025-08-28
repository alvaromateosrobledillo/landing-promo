export function saveLead(lead) {
  const all = JSON.parse(localStorage.getItem("leads") || "[]");
  all.push({ ...lead, createdAt: new Date().toISOString() });
  localStorage.setItem("leads", JSON.stringify(all));
}

export function loadFaqs() {
  const added = JSON.parse(localStorage.getItem("faqs_added") || "[]");
  return fetch("/faqs.json")
    .then((r) => r.json())
    .then((base) => [...base, ...added])
    .catch(() => added);
}

export function addFaq(faq) {
  const added = JSON.parse(localStorage.getItem("faqs_added") || "[]");
  added.push({ ...faq, id: Date.now() });
  localStorage.setItem("faqs_added", JSON.stringify(added));
}

export function loadProducts() {
  return fetch("/products.json").then((r) => r.json());
}
