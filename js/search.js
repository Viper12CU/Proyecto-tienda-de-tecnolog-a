// =====================================================
// Autocompletado para navegación interna (accesible)
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('search');
    const list = document.getElementById('search-suggestions');
    if (!input || !list) return;

    const IN_PAGES = /\/pages\//.test(location.pathname);

    // Canonical paths siempre relativos a raíz del proyecto
    const DATA = [
        // Secciones index
        { label:'Inicio', path:'index.html', type:'Página' },
        { label:'Categorías', path:'index.html#catTitle', type:'Sección' },
        { label:'Productos destacados', path:'index.html#featTitle', type:'Sección' },
        { label:'Blog (preview)', path:'index.html#blogTitle', type:'Sección' },
        { label:'Newsletter', path:'index.html#newsTitle', type:'Sección' },
        // Páginas
        { label:'Productos', path:'pages/productos.html', type:'Página' },
        { label:'Blog', path:'pages/galeria.html', type:'Página' },
        { label:'Contacto', path:'pages/contacto.html', type:'Página' },
        { label:'Política de Privacidad', path:'pages/privacidad.html', type:'Página' },
        // Categorías catálogo (anclas)
        { label:'Portátiles', path:'pages/productos.html#portatiles', type:'Categoría' },
        { label:'PC Gaming', path:'pages/productos.html#pc', type:'Categoría' },
        { label:'Smartphones', path:'pages/productos.html#smartphones', type:'Categoría' },
        { label:'Periféricos', path:'pages/productos.html#perifericos', type:'Categoría' },
        { label:'Componentes', path:'pages/productos.html#componentes', type:'Categoría' }
    ];

    function resolvePath(canon) {
        if (!IN_PAGES) return canon; // estamos en raíz
        if (canon.startsWith('pages/')) return canon.replace(/^pages\//,''); // misma carpeta
        // index.html u otra cosa en raíz
        return '../' + canon;
    }

    let currentIndex = -1;
    let currentResults = [];

    function clearSuggestions() {
        list.innerHTML = '';
        list.classList.remove('show');
        input.setAttribute('aria-expanded','false');
        currentIndex = -1;
    }

    function highlight(label, query) {
        if (!query) return label;
        const esc = query.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
        return label.replace(new RegExp(esc,'ig'), m => `<mark style="background:var(--primary);color:#fff;border-radius:3px;padding:0 2px;">${m}</mark>`);
    }

    function render(results) {
        list.innerHTML='';
        if (!results.length) { clearSuggestions(); return; }
        const frag=document.createDocumentFragment();
        results.forEach((r,i)=>{
            const li=document.createElement('li');
            li.id=`sugg-${i}`;
            li.setAttribute('role','option');
            li.dataset.url=resolvePath(r.path);
            li.innerHTML=`<span style="opacity:.6;font-size:.55rem;letter-spacing:1px;text-transform:uppercase;">${r.type}</span> ${highlight(r.label,input.value)}`;
            li.addEventListener('mousedown',e=>{ e.preventDefault(); navigate(li.dataset.url); });
            frag.appendChild(li);
        });
        list.appendChild(frag);
        list.classList.add('show');
        input.setAttribute('aria-expanded','true');
    }

    function navigate(url){
        clearSuggestions();
        window.location.href=url;
    }

    input.addEventListener('input',()=>{
        const q=input.value.trim().toLowerCase();
        if(!q){ clearSuggestions(); return; }
        currentResults = DATA.filter(d=> d.label.toLowerCase().includes(q));
        render(currentResults.slice(0,9));
    });

    input.addEventListener('focus',()=>{
        if(!input.value.trim()){
            // sugerencias iniciales (más usadas)
            render(DATA.filter(d=>['Productos','Blog','Contacto','Portátiles','PC Gaming'].includes(d.label)));
        }
    });

    input.addEventListener('keydown',e=>{
        if(!['ArrowDown','ArrowUp','Enter','Escape'].includes(e.key)) return;
        const options=[...list.querySelectorAll('li')];
        if(e.key==='Escape'){ clearSuggestions(); return; }
        if(!options.length) return;
        if(e.key==='ArrowDown'){ e.preventDefault(); currentIndex=(currentIndex+1)%options.length; updateActive(options); }
        else if(e.key==='ArrowUp'){ e.preventDefault(); currentIndex=(currentIndex-1+options.length)%options.length; updateActive(options); }
        else if(e.key==='Enter'){
            if(currentIndex>=0){ e.preventDefault(); navigate(options[currentIndex].dataset.url); }
        }
    });

    function updateActive(options){
        options.forEach((o,i)=>{
            if(i===currentIndex){ o.setAttribute('aria-selected','true'); o.style.background='var(--grad-1)'; o.style.color='#fff'; }
            else { o.setAttribute('aria-selected','false'); o.style.background=''; o.style.color=''; }
        });
    }

    document.addEventListener('click', e=>{
        if(!input.contains(e.target) && !list.contains(e.target)) clearSuggestions();
    });
});
