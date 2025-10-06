// =============================
// TiendaTech Frontend Core JS
// UI dinámica básica sin frameworks
// =============================

document.addEventListener('DOMContentLoaded', () => {
	const yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = new Date().getFullYear();

	initNav();
	initAnimations();
	renderFeaturedProducts();
	simulateGallery();
	initNewsletter();
});

// -----------------------------
// Navegación responsive
// -----------------------------
function initNav() {
	const toggle = document.querySelector('.nav-toggle');
	const navList = document.querySelector('.nav-list');
	if (!toggle || !navList) return;
	toggle.addEventListener('click', () => {
		const expanded = toggle.getAttribute('aria-expanded') === 'true';
		toggle.setAttribute('aria-expanded', String(!expanded));
		navList.classList.toggle('show');
	});
	// Cerrar al click fuera
	document.addEventListener('click', (e) => {
		if (!navList.contains(e.target) && e.target !== toggle) {
			navList.classList.remove('show');
			toggle.setAttribute('aria-expanded', 'false');
		}
	});
}

// -----------------------------
// Animaciones progresivas
// -----------------------------
function initAnimations() {
	const observer = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.add('visible');
				observer.unobserve(entry.target);
			}
		});
	}, { threshold: 0.15 });

	document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
}

// -----------------------------
// Productos destacados
// -----------------------------
const FEATURED = [
	{
		id: "c1",
		nombre: 'Portátil HP de 14"',
		precio: 1299,
		categoria: "portatiles",
		tag: "Nuevo",
		img: "/images/Portátil HP de 14 .jpeg"
	},
	{
		id: "c2",
		nombre: "Torres de pc Nfortec",
		precio: 4499,
		categoria: "pc",
		tag: "Pro",
		img: "/images/Torres de Pc.jpeg"
	},
	{
		id: "c3",
		nombre: "IPhone 17 Pro Max",
		precio: 1199,
		categoria: "smartphones",
		tag: "Top",
		img: "/images/Iphone.jpeg"
	},
	{
		id: "c4",
		nombre: "Logitech PRO X SUPERLIGHT 2 LIGHTSPEED",
		precio: 89,
		categoria: "perifericos",
		tag: "Hot",
		img: "/images/Logitech PRO X SUPERLIGHT 2 LIGHTSPEED.jpeg"
	},
	{
		id: "c5",
		nombre: "Teclado Mecanico Gamer USB 2_0 ",
		precio: 179,
		categoria: "perifericos",
		tag: "Hot",
		img: "/images/Teclado Mecanico Gamer USB 2_0   RGB  KG933G  Saber 61  Negro  Marvo.jpeg"
	},
];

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
			<div class='prod-media' aria-label='Imagen de ${p.nombre}'>
            ${p.img
				? `<img src='${p.img}' alt='${p.nombre}' loading="lazy" decoding="async">`
				: `<span class="ph">IMG</span>`
			}
          </div>
			<h3>${p.nombre}</h3>
			<span class="prod-cat">${p.categoria}</span>
			<p class="price">${formatPrice(p.precio)}</p>
			<button class="btn outline" data-add="${p.id}">Agregar</button>
		`;
		frag.appendChild(card);
	});
	container.appendChild(frag);
	initAnimations(); // observar nuevas tarjetas
}

function formatPrice(v) { return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(v); }

// -----------------------------
// Simulación de galería (placeholders)
// -----------------------------
function simulateGallery() {
	const gal = document.getElementById('homeGallery');
	if (!gal) return;
	gal.innerHTML = '';
	const blogImg = [
		"/images/Qué es y Cómo Funciona el CPU o Procesador.jpeg",
		"/images/Teclado blanco gamer.jpeg",
		"/images/Asus Introduces ROG ASTRAL RTX 50 Series with Built-In Gyroscopes and Accelerometers.jpeg",
		"/images/Dreamcolor _.jpeg"
	];
	blogImg.forEach((img, i) => {
		const fig = document.createElement('figure');
		fig.className = 'card';
		fig.style.minHeight = '140px';
		fig.setAttribute('data-animate', '');
		fig.innerHTML = `<div class='blog-media' aria-label='Imagen de blog ${i + 1}'>
			<img src='${img}' alt='Imagen de blog ${i + 1}' loading="lazy" decoding="async">
		</div>`;
		gal.appendChild(fig);
	});
	initAnimations();
}

// -----------------------------
// Newsletter (validación simple)
// -----------------------------
function initNewsletter() {
	const form = document.getElementById('newsletterForm');
	if (!form) return;
	form.addEventListener('submit', e => {
		e.preventDefault();
		const email = form.querySelector('input[name="email"]');
		const errorEl = form.querySelector('[data-error-for="newsEmail"]');
		if (!email.value.trim()) {
			errorEl.textContent = 'El correo es obligatorio';
			email.focus();
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
			errorEl.textContent = 'Formato inválido';
			email.focus();
			return;
		}
		errorEl.textContent = '';
		form.reset();
		showToast('¡Suscripción exitosa!');
	});
}

// -----------------------------
// Toast minimalista
// -----------------------------
function showToast(msg) {
	let host = document.getElementById('toastHost');
	if (!host) {
		host = document.createElement('div');
		host.id = 'toastHost';
		host.style.position = 'fixed';
		host.style.bottom = '20px';
		host.style.right = '20px';
		host.style.display = 'flex';
		host.style.flexDirection = 'column';
		host.style.gap = '10px';
		host.style.zIndex = '999';
		document.body.appendChild(host);
	}
	const el = document.createElement('div');
	el.textContent = msg;
	el.style.background = 'var(--grad-1)';
	el.style.color = '#fff';
	el.style.padding = '.65rem 1rem';
	el.style.fontSize = '.7rem';
	el.style.letterSpacing = '.5px';
	el.style.borderRadius = '999px';
	el.style.boxShadow = 'var(--shadow-glow)';
	el.style.opacity = '0';
	el.style.transform = 'translateY(6px)';
	el.style.transition = '300ms ease';
	host.appendChild(el);
	requestAnimationFrame(() => {
		el.style.opacity = '1';
		el.style.transform = 'translateY(0)';
	});
	setTimeout(() => {
		el.style.opacity = '0';
		el.style.transform = 'translateY(-6px)';
		setTimeout(() => el.remove(), 400);
	}, 3200);
}

// Exponer para depuración si se requiere
window.TiendaTech = { renderFeaturedProducts, simulateGallery };
