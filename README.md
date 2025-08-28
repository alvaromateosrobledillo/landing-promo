

```markdown
# 📱 Landing Promo – React + JSON Server

Landing page de prueba desarrollada con **React (Vite)** y un **mock backend con JSON Server**.  
Incluye cabecera, sección hero, formulario de contacto, listado de productos y preguntas frecuentes.

---

## 🚀 Tecnologías

- **React + Vite**
- **Bootstrap 5** (maquetación base)
- **Custom CSS** (estilos propios)
- **JSON Server** (API fake local para simular BD)

---

````

En la raíz se encuentra:

- `db.json` → base de datos fake para JSON Server.
- `public/hero.png` → imagen usada en el hero.

---

## 🔌 Endpoints disponibles (JSON Server)

```bash
http://localhost:5000/products   # Lista de productos
http://localhost:5000/faqs       # Preguntas frecuentes
http://localhost:5000/contacts   # Contactos/Leads
````

---

## ▶️ Cómo ejecutar

1. Instalar dependencias:

```bash
npm install
```

2. Arrancar el backend fake (JSON Server):

```bash
npm run server
```

3. Arrancar la app React:

```bash
npm run dev
```

- Frontend: [http://localhost:5173](http://localhost:5173)
- API: [http://localhost:5000](http://localhost:5000)

---

## ✨ Funcionalidades

- **Formulario de contacto**: guarda leads en `contacts` (JSON Server).
- **Productos**: cargados dinámicamente desde la API.
- **FAQs**: listado editable, se pueden añadir nuevas preguntas.
- **Responsive**: adaptado a móvil, tablet y escritorio.
- **Estilos customizados**: botones pill, hero con gradiente, cards de producto.

---

## 📸 Demo

![Hero Screenshot](public/hero.png)

---

## 📄 Notas

- JSON Server se usa solo como simulación. En un proyecto real, esto se sustituiría por un backend con BD.
- Los datos iniciales (productos, faqs, contactos) están en `db.json`.

```

