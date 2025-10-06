<div align="center">

# ⚡ TiendaTech – Frontend Estático

Plataforma demostrativa de una tienda de tecnología (catálogo, blog y utilidades) implementada con **HTML5 + CSS3 + JavaScript Vanilla** enfocada en: accesibilidad, componentes reutilizables, semántica, rendimiento y buenas prácticas de UI.

</div>

---

## 📑 Índice

1. [Resumen](#-resumen)
2. [Stack y Principios](#-stack-y-principios)
3. [Estructura de Carpetas](#-estructura-de-carpetas)
4. [Flujo de la Interfaz](#-flujo-de-la-interfaz)
5. [Funcionalidades Clave](#-funcionalidades-clave)
6. [Arquitectura y Organización del Código](#-arquitectura-y-organización-del-código)
7. [Diseño y Sistema Visual](#-diseño-y-sistema-visual)
8. [Accesibilidad (A11y)](#-accesibilidad-a11y)
9. [SEO Básico](#-seo-básico)
10. [Validaciones y UX](#-validaciones-y-ux)
11. [Ejemplos de Código](#-ejemplos-de-código)
12. [Extensión / Cómo Escalar](#-extensión--cómo-escalar)
13. [Rendimiento y Optimizaciones](#-rendimiento-y-optimizaciones)
14. [Seguridad y Limitaciones](#-seguridad-y-limitaciones)
15. [Guía de Desarrollo Local](#-guía-de-desarrollo-local)
16. [Mejoras Futuras Sugeridas](#-mejoras-futuras-sugeridas)
17. [Licencia / Uso Académico](#-licencia--uso-académico)

---

## 🧩 Resumen

Este proyecto simula el frontend de una tienda especializada en hardware y periféricos. Incluye:

- Página principal con hero, categorías, productos destacados, blog preview y newsletter.
- Catálogo con filtrado por categoría (sin backend real, datos en estructuras JS in–page).
- Blog ("galería") con filtro dinámico de artículos por etiquetas.
- Búsqueda interna accesible con autocompletado (secciones + páginas + anclas).
- Formulario de contacto con validaciones puntuales y feedback de estado.
- Simulación de autenticación (registro / login) en **localStorage** (puramente demostrativa).
- Animaciones progresivas con IntersectionObserver y micro–componentes reutilizables.

> No hay servidor ni API. Todo es estático / client-side.

---

## 🛠️ Stack y Principios

| Capa | Tecnología | Notas |
|------|------------|-------|
| Marcado | HTML5 semántico | Roles ARIA, headings jerárquicos, landmarks. |
| Estilos | CSS3 (arquitectura utilitaria + design tokens) | Variables CSS para paleta, espaciamiento y radios. |
| Lógica | JavaScript Vanilla (ES6+) | Modularidad ligera por archivo (responsabilidad única). |
| Persistencia local | localStorage | Sólo para cuenta simulada y sesión. |

Principios aplicados: Progressive Enhancement, Accesibilidad primero, Rendimiento (lazy / defer mental), Simplicidad antes que sobre–ingeniería.

---

## 📂 Estructura de Carpetas

```
index.html
pages/               # Páginas secundarias
	productos.html     # Catálogo con filtros
	galeria.html       # Blog dinámico (render por JS inline)
	contacto.html      # Formulario validado en cliente
	privacidad.html    # Documento legal
css/
	styles.css         # Hoja principal (tokens + componentes + layout)
	responsive.css     # Ajustes y overrides responsivos
js/
	main.js            # Inicialización global (nav, animaciones, destacados, newsletter, galería home)
	auth.js            # Lógica de modal + tabs + validación + sesión (localStorage)
	search.js          # Autocompletado accesible de navegación interna
	(blog.js, productos.js, etc. vacíos para escalado futuro)
images/              # Recursos estáticos (productos y blog)
README.md            # Documentación técnica
```

---

## 🔁 Flujo de la Interfaz

1. Usuario entra a `index.html` → se inyectan productos destacados y previsualizaciones.
2. Puede usar el buscador global (teclado: flechas + Enter) para navegar.
3. Abre el modal de perfil → registro o login (persistencia simulada).
4. Visita el catálogo → filtra productos (botones asignan clase activa y re-render). 
5. En el blog aplica chips de filtro por tag (render dinámico accesible con aria-live).
6. En contacto envía formulario validado con feedback inline.

---

## 🚀 Funcionalidades Clave

- Navegación responsive con hamburguesa accesible.
- Autocompletado contextual (páginas + anclas) con resaltado del término.
- Sistema de autenticación simulado (registro / login / logout) + focus trapping en modal.
- Filtrado de catálogo (array en memoria + render incremental).
- Blog con filtro de etiquetas y plantilla reutilizable de tarjeta.
- Newsletter con validación de email e inyección de toast.
- Animaciones progresivas (IntersectionObserver, sin bloquear pintura inicial).
- Design tokens para consistencia visual.

---

## 🧱 Arquitectura y Organización del Código

| Archivo | Responsabilidad |
|---------|-----------------|
| `main.js` | Punto de entrada. Orquesta features globales. Expone utilidades en `window.TiendaTech` para debug. |
| `auth.js` | Modal accesible: focus trap, ESC, backdrop, tabs, validación y almacenamiento. |
| `search.js` | Dataset estático + resolución de rutas relativas + control de teclado y estado ARIA. |
| HTML in-page scripts (`productos.html`, `galeria.html`, `contacto.html`) | Datos específicos y render local (mantiene carga inicial ligera). |
| `styles.css` | Tokens, layout, componentes, estados, utilidades, animaciones. |
| `responsive.css` | Ajustes condicionales y small-screen refinements. |

Patrones aplicados:

- Funciones puras pequeñas para formateo (`formatPrice`, `formateaFecha`).
- Delegación de eventos mínima (chips, filtros, teclado).
- Re-render contenido reemplazando `innerHTML` en contenedores controlados.
- IDs descriptivos y clases semánticas.

---

## 🎨 Diseño y Sistema Visual

Tokens CSS (variables en `:root`): colores de fondo, acentos, gradientes, tipografía, sombras, radios, espaciado. Esto facilita:

- Theming futuro (modo claro) cambiando sólo el bloque `:root`.
- Consistencia en distancias y proporciones.
- Efectos reutilizables (focus ring, sombras, badges, chips, etc.).

Componentes destacados: `.product-card`, `.blog-card`, `.chip`, `.btn`, `.auth-form`, `.suggestions`, `.hero`, `.gradient-surface`.

---

## ♿ Accesibilidad (A11y)

- Landmarks: `header`, `main`, `footer` + skip link inicial.
- Roles y atributos: `role="search"`, `role="dialog"`, `aria-modal`, `aria-expanded`, `aria-live`, `role="listbox"`, `role="option"`.
- Focus trap manual en modal autenticación.
- Navegación por teclado en autocompletado (ArrowUp / ArrowDown / Enter / Escape).
- Etiquetas asociadas a inputs + mensajes de error con `aria-invalid`.
- Contraste alto (texto sobre fondos oscuros y acentos brillantes).
- Animaciones desactivables con `prefers-reduced-motion: reduce`.

---

## 🔍 SEO Básico

- Uso de `meta description` en páginas clave.
- Encabezados jerárquicos (`h1` único por vista, subsecciones `h2`).
- Atributos `alt` en imágenes dinámicas.
- Rutas limpias relativas (`pages/...`).

---

## ✅ Validaciones y UX

Formulario de contacto y autenticación incluyen:

- Validación mínima de email con regex.
- Longitudes mínimas (nombre ≥ 2 / contraseña ≥ 6 / mensaje ≥ 10).
- Mensajes contextuales en `<small>` persistentes.
- Feedback post-envío (simulado) y reset controlado.

Newsletter: validación y toast centralizado.

---

## 💻 Ejemplos de Código

### 1. Render de Productos Destacados (`main.js`)

```js
function renderFeaturedProducts() {
	const container = document.getElementById('featuredProducts');
	if (!container) return;
	const frag = document.createDocumentFragment();
	FEATURED.forEach(p => {
		const card = document.createElement('article');
		card.className = 'product-card';
		card.setAttribute('data-animate', '');
		card.innerHTML = `
			<span class="badge">${p.tag}</span>
			<div class='prod-media'>
				<img src='${p.img}' alt='${p.nombre}' loading='lazy'>
			</div>
			<h3>${p.nombre}</h3>
			<span class='prod-cat'>${p.categoria}</span>
			<p class='price'>${formatPrice(p.precio)}</p>
			<button class='btn outline' data-add='${p.id}'>Agregar</button>`;
		frag.appendChild(card);
	});
	container.appendChild(frag);
	initAnimations();
}
```

### 2. Autocompletado Accesible (`search.js`)

```js
input.addEventListener('keydown', e => {
	if(!['ArrowDown','ArrowUp','Enter','Escape'].includes(e.key)) return;
	const options = [...list.querySelectorAll('li')];
	if (e.key==='Escape') { clearSuggestions(); return; }
	if (!options.length) return;
	if (e.key==='ArrowDown') { e.preventDefault(); currentIndex=(currentIndex+1)%options.length; }
	else if (e.key==='ArrowUp') { e.preventDefault(); currentIndex=(currentIndex-1+options.length)%options.length; }
	else if (e.key==='Enter' && currentIndex>=0) { e.preventDefault(); navigate(options[currentIndex].dataset.url); }
	updateActive(options);
});
```

### 3. Focus Trap + Modal Autenticación (`auth.js`)

```js
function trapFocus(e){
	if(e.key !== 'Tab') return;
	const nodes = getFocusable();
	const first = nodes[0], last = nodes[nodes.length - 1];
	if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
	else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}
```

### 4. Filtro de Blog por Etiquetas (`galeria.html` inline)

```js
chipRow.addEventListener('click', e => {
	const btn = e.target.closest('.chip');
	if(!btn) return;
	chipRow.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
	btn.classList.add('active');
	renderPosts(btn.dataset.filter);
});
```

### 5. Validación de Newsletter + Toast

```js
form.addEventListener('submit', e => {
	e.preventDefault();
	if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
		errorEl.textContent = 'Formato inválido';
		return;
	}
	errorEl.textContent = '';
	form.reset();
	showToast('¡Suscripción exitosa!');
});
```

### 6. IntersectionObserver para Animaciones

```js
const observer = new IntersectionObserver(entries => {
	entries.forEach(entry => {
		if(entry.isIntersecting){
			entry.target.classList.add('visible');
			observer.unobserve(entry.target);
		}
	});
},{ threshold: 0.15 });

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
```

---

## 🧬 Extensión / Cómo Escalar

| Objetivo | Estrategia Sugerida |
|----------|---------------------|
| API real de productos | Migrar arrays a fetch (`/api/products`) + spinner + cache IndexedDB. |
| Modularización JS | Migrar a ES Modules (`type="module"`) y separar helpers (`utils/`). |
| Build / Bundling | Vite / Parcel para minificación y cache busting. |
| Temas (dark/light) | Alternar `data-theme` + redefinir variables CSS. |
| Estado global | `localStorage` + capa wrapper reactiva, o futura migración a framework (React / Svelte) si escala. |
| Accesibilidad extra | Añadir skip a secciones, ARIA live para agregado de productos, soporte i18n. |

---

## ⚙️ Rendimiento y Optimizaciones

Aplicadas:

- Imágenes con `loading="lazy"` y `decoding="async"`.
- Reflow reducido (DocumentFragment en renders masivos).
- CSS concentrado (1 hoja principal + overrides). 
- Evita frameworks pesados → menor TBT.
- Observador de intersección en vez de eventos de scroll.

Posibles mejoras:

- Generar versiones webp/avif de imágenes.
- Minificar CSS/JS para producción.
- Prefetch de vistas secundarias cuando idle.
- Critical CSS inline inicial.

---

## 🔐 Seguridad y Limitaciones

La autenticación es **falsa** (no cifra ni protege datos). Limitaciones:

- Contraseñas almacenadas en claro en `localStorage` → sólo demostración.
- No hay control de sesión real / expiración.
- No se validan inputs contra XSS avanzado (aunque no se evalúa HTML de usuario, se podría endurecer).

Mitigaciones futuras:

- Backend con hashing (Argon2 / bcrypt).
- Sanitización estricta (DOMPurify) si se admiten contenidos ricos.
- CSP headers (al desplegar en servidor real).

---

## 🧪 Guía de Desarrollo Local

Proyecto 100% estático. Basta un servidor simple para evitar problemas de rutas relativas si se amplía.

### Opción 1: VS Code Live Server
Extensión → botón "Go Live" en raíz.

### Opción 2: Python HTTP (Linux / macOS / WSL)
```bash
python3 -m http.server 8080
# Navega a: http://localhost:8080
```

### Opción 3: Node (http-server)
```bash
npm i -g http-server
http-server -p 8080
```

---

## 🔮 Mejoras Futuras Sugeridas

- Carrito persistente + microinteracciones.
- Paginación y/o carga incremental en catálogo.
- Detalle de producto (modal / página individual).
- Sistema de favoritos (localStorage + badges).
- Buscador con ranking fuzzy (Lunr / Fuse.js).
- Lazy hydration de módulos no críticos.
- Modo oscuro/claro con preferencia de sistema.
- Test de accesibilidad automatizados (axe-core + CI).
- Integrar Service Worker (cache offline). 

---

## 📄 Licencia / Uso Académico

Proyecto orientado a fines educativos. Puedes reutilizar la estructura y snippets citando la fuente. Imágenes incluidas sólo como recurso demostrativo no comercial.

---

## 🙌 Créditos / Autoría

Desarrollado como práctica de Programación Web (2025). Incluye patrones modernos de frontend sin frameworks.

---

¿Dudas o quieres extenderlo? Abre un issue / agrega tu rama y continúa iterando. 🚀

