/* P&P — Catálogo mayorista. App React. Monta en #root. */
const { useState, useEffect, useRef, useMemo } = React;
const DATA = window.PYP_CATALOG;
const LS_KEY = "pyp_pedido_v1";

/* ---------- helpers ---------- */
function splitKey(key) { const i = key.indexOf("::"); return i < 0 ? [key, null] : [key.slice(0, i), key.slice(i + 2)]; }

function useCart() {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch (e) { return {}; }
  });
  useEffect(() => { localStorage.setItem(LS_KEY, JSON.stringify(cart)); }, [cart]);
  const add = id => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const sub = id => setCart(c => { const n = (c[id] || 0) - 1; const nc = { ...c }; if (n <= 0) delete nc[id]; else nc[id] = n; return nc; });
  const clear = () => setCart({});
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const lines = Object.keys(cart).length;
  return { cart, add, sub, clear, count, lines };
}

/* ---------- price helpers ---------- */
const priceFmt = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 });
function formatPrice(n) { return "$" + priceFmt.format(n); }
// Las variantes pueden ser un string ("Queso"), o un objeto { name, img } y/o { name, price }.
// Si la variante no trae price propio, se usa el precio base del producto.
function variantName(v) { return typeof v === "string" ? v : v.name; }
function variantImg(v) { return typeof v === "string" ? null : v.img; }
function variantPrice(v) { return typeof v === "string" ? undefined : v.price; }
function priceFor(p, selVar) { return (selVar && variantPrice(selVar)) ?? p.price; }

/* ---------- product card ---------- */
function ProductCard({ p, cart, onAdd, onSub }) {
  const [imgErr, setImgErr] = useState(false);
  const [variant, setVariant] = useState(p.variants ? variantName(p.variants[0]) : null);
  const key = variant ? `${p.id}::${variant}` : p.id;
  const qty = cart[key] || 0;
  // Si la variante elegida tiene foto propia, se muestra esa; si no, la general del producto.
  const selVar = p.variants && p.variants.find(v => variantName(v) === variant);
  const currentImg = (selVar && variantImg(selVar)) || p.img;
  const currentPrice = priceFor(p, selVar);
  const showImg = currentImg && !imgErr;
  const pickVariant = name => { setVariant(name); setImgErr(false); };
  return (
    <div className="pp-card">
      <div className="pp-card__media">
        <span className="pp-brandtag">{p.brand}</span>
        {showImg
          ? <img src={currentImg} alt={p.name} loading="lazy" onError={() => setImgErr(true)} />
          : <div className="pp-ph"><i data-lucide="image-off"></i><span>{p.brand}</span></div>}
      </div>
      <div className="pp-card__body">
        <h3 className="pp-card__name">{p.name}</h3>
        {currentPrice != null && <div className="pp-card__price">{formatPrice(currentPrice)}</div>}
        <p className="pp-card__desc">{p.desc}</p>
        {p.variants && (
          <div className="pp-variants" role="group" aria-label="Elegí la variedad">
            {p.variants.map(v => { const n = variantName(v); return (
              <button key={n} className={"pp-vchip" + (n === variant ? " on" : "")} onClick={() => pickVariant(n)}>{n}</button>
            ); })}
          </div>
        )}
        <div className="pp-card__tags">
          {p.tags.map(t => <span key={t} className="pp-tag">{t}</span>)}
        </div>
      </div>
      <div className="pp-card__foot">
        {qty > 0 ? (
          <div className="pp-stepper">
            <button onClick={() => onSub(key)} aria-label="Quitar"><i data-lucide="minus"></i></button>
            <span>{qty}</span>
            <button onClick={() => onAdd(key)} aria-label="Agregar"><i data-lucide="plus"></i></button>
          </div>
        ) : (
          <button className="pp-add" onClick={() => onAdd(key)}>
            <i data-lucide="plus"></i> Agregar
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------- order drawer ---------- */
function OrderDrawer({ open, onClose, cart, add, sub, clear }) {
  const [comercio, setComercio] = useState(() => localStorage.getItem("pyp_comercio") || "");
  const [zona, setZona] = useState(() => localStorage.getItem("pyp_zona") || "");
  const [comentario, setComentario] = useState(() => localStorage.getItem("pyp_comentario") || "");
  const [comercioError, setComercioError] = useState(false);
  const comercioRef = useRef(null);
  useEffect(() => { localStorage.setItem("pyp_comercio", comercio); }, [comercio]);
  useEffect(() => { localStorage.setItem("pyp_zona", zona); }, [zona]);
  useEffect(() => { localStorage.setItem("pyp_comentario", comentario); }, [comentario]);
  const items = Object.keys(cart).map(key => {
    const [id, variant] = splitKey(key);
    const p = DATA.products.find(x => x.id === id);
    if (!p) return { key, p: null };
    const selVar = p.variants && p.variants.find(v => variantName(v) === variant);
    const unitPrice = priceFor(p, selVar);
    const q = cart[key];
    return { key, p, variant, q, unitPrice, lineTotal: unitPrice != null ? unitPrice * q : null };
  }).filter(x => x.p);
  const count = items.reduce((a, b) => a + b.q, 0);
  const total = items.reduce((a, b) => a + (b.lineTotal || 0), 0);

  const waMsg = () => {
    let msg = "¡Hola P&P! 👋 Quiero hacer un pedido mayorista:\n\n";
    const byCat = {};
    items.forEach(({ p, q, variant, unitPrice, lineTotal }) => {
      const priceStr = unitPrice != null ? ` — ${formatPrice(unitPrice)} c/u = ${formatPrice(lineTotal)}` : "";
      (byCat[p.cat] = byCat[p.cat] || []).push(`• ${q}x ${p.name}${variant ? ` — ${variant}` : ""} (${p.brand})${priceStr}`);
    });
    DATA.categories.forEach(c => {
      if (byCat[c.id]) { msg += `*${c.name}*\n` + byCat[c.id].join("\n") + "\n\n"; }
    });
    msg += `Total: ${count} ${count === 1 ? "ítem" : "ítems"}.\n`;
    msg += `*Total a pagar: ${formatPrice(total)}*\n`;
    if (comercio) msg += `Comercio: ${comercio}.\n`;
    if (zona) msg += `Zona: ${zona}.\n`;
    if (comentario) msg += `Comentario: ${comentario}.`;
    return `https://wa.me/${DATA.whatsapp}?text=${encodeURIComponent(msg)}`;
  };

  // Registra el pedido en Supabase para el panel de ventas. No bloquea el envío
  // real por WhatsApp: si falla el insert, el link igual se abre.
  const logOrder = () => {
    window.pypSupabase.from("orders").insert({
      items: items.map(({ p, variant, q, unitPrice, lineTotal }) => ({
        product_id: p.id, name: p.name, brand: p.brand, variant: variant || null,
        qty: q, unit_price: unitPrice, line_total: lineTotal,
      })),
      total,
      comercio: comercio || null,
      zona: zona || null,
      comentario: comentario || null,
    }).then(({ error }) => { if (error) console.error("No se pudo registrar el pedido:", error); });
  };

  const handleSendClick = e => {
    if (!comercio.trim()) {
      e.preventDefault();
      setComercioError(true);
      comercioRef.current && comercioRef.current.focus();
      return;
    }
    logOrder();
  };

  return (
    <React.Fragment>
      <div className={"pp-scrim" + (open ? " on" : "")} onClick={onClose}></div>
      <aside className={"pp-drawer" + (open ? " on" : "")} aria-hidden={!open}>
        <header className="pp-drawer__head">
          <div>
            <div className="pp-drawer__title">Tu pedido</div>
            <div className="pp-drawer__sub">{count} {count === 1 ? "ítem" : "ítems"}{total > 0 ? ` · ${formatPrice(total)}` : ""}</div>
          </div>
          <button className="pp-iconbtn" onClick={onClose} aria-label="Cerrar"><i data-lucide="x"></i></button>
        </header>

        <div className="pp-drawer__body">
          {items.length === 0 ? (
            <div className="pp-empty">
              <i data-lucide="shopping-basket"></i>
              <p>Tu pedido está vacío.<br />Agregá productos del catálogo.</p>
            </div>
          ) : items.map(({ key, p, q, variant, unitPrice, lineTotal }) => (
            <div className="pp-line" key={key}>
              {p.img ? <img src={p.img} alt="" /> : <div className="pp-line__ph">{p.brand[0]}</div>}
              <div className="pp-line__info">
                <div className="pp-line__name">{p.name}{variant ? <span className="pp-line__var"> · {variant}</span> : null}</div>
                <div className="pp-line__brand">{p.brand}</div>
                {unitPrice != null && <div className="pp-line__price">{formatPrice(unitPrice)} c/u · <b>{formatPrice(lineTotal)}</b></div>}
              </div>
              <div className="pp-stepper sm">
                <button onClick={() => sub(key)}><i data-lucide="minus"></i></button>
                <span>{q}</span>
                <button onClick={() => add(key)}><i data-lucide="plus"></i></button>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="pp-drawer__foot">
            <div className="pp-total"><span>Total del pedido</span><strong>{formatPrice(total)}</strong></div>
            <div className="pp-field">
              <label>Nombre del comercio *</label>
              <input
                ref={comercioRef}
                value={comercio}
                onChange={e => { setComercio(e.target.value); if (comercioError) setComercioError(false); }}
                placeholder="Ej: Dietética La Huerta"
                style={comercioError ? { borderColor: "#B23A2E" } : undefined}
              />
              {comercioError && <p className="pp-note" style={{ color: "#B23A2E", textAlign: "left", margin: "4px 0 0" }}>Contanos el nombre de tu comercio para poder identificar el pedido.</p>}
            </div>
            <div className="pp-field">
              <label>Zona / localidad</label>
              <input value={zona} onChange={e => setZona(e.target.value)} placeholder="Ej: Lomas de Zamora" />
            </div>
            <div className="pp-field">
              <label>Comentario (opcional)</label>
              <textarea value={comentario} onChange={e => setComentario(e.target.value)} placeholder="Ej: Preferís horario de entrega, aclaración del pedido, etc." rows={3} />
            </div>
            <a className="pp-wa" href={waMsg()} target="_blank" rel="noopener noreferrer" onClick={handleSendClick}>
              <i data-lucide="message-circle"></i> Enviar pedido por WhatsApp
            </a>
            <button className="pp-clear" onClick={clear}>Vaciar pedido</button>
            <p className="pp-note">Te respondemos con disponibilidad y precios mayoristas.</p>
          </div>
        )}
      </aside>
    </React.Fragment>
  );
}

/* ---------- main app ---------- */
function App() {
  const { cart, add, sub, clear, count } = useCart();
  const total = useMemo(() => Object.keys(cart).reduce((sum, key) => {
    const [id, variant] = splitKey(key);
    const p = DATA.products.find(x => x.id === id);
    if (!p) return sum;
    const selVar = p.variants && p.variants.find(v => variantName(v) === variant);
    const unitPrice = priceFor(p, selVar);
    return sum + (unitPrice != null ? unitPrice * cart[key] : 0);
  }, 0), [cart]);
  const [active, setActive] = useState("todos");
  const [query, setQuery] = useState("");
  const [drawer, setDrawer] = useState(false);

  useEffect(() => { const t = setTimeout(() => window.lucide && lucide.createIcons(), 20); return () => clearTimeout(t); });

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => DATA.products.filter(p => {
    const inCat = active === "todos" || p.cat === active;
    const inQ = !q || (p.name + " " + p.brand + " " + p.desc + " " + p.tags.join(" ")).toLowerCase().includes(q);
    return inCat && inQ;
  }), [active, q]);

  const cats = useMemo(() => {
    const used = active === "todos" && !q ? DATA.categories : DATA.categories.filter(c => filtered.some(p => p.cat === c.id));
    return used;
  }, [active, q, filtered]);

  return (
    <React.Fragment>
      {/* header */}
      <header className="pp-header">
        <div className="pp-header__inner">
          <div className="pp-brand">
            <img src="assets/logo-truck-full-pub.png" alt="P&P Distribuidora" />
            <div>
              <div className="pp-brand__name">Catálogo Mayorista</div>
              <div className="pp-brand__sub">P&amp;P Distribuidora · Zona Sur</div>
            </div>
          </div>
          <div className="pp-search">
            <i data-lucide="search"></i>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar producto o marca…" />
            {query && <button onClick={() => setQuery("")} aria-label="Limpiar"><i data-lucide="x"></i></button>}
          </div>
          <button className="pp-orderbtn" onClick={() => setDrawer(true)}>
            <i data-lucide="shopping-basket"></i>
            <span>Pedido</span>
            {count > 0 && <span className="pp-orderbtn__badge">{count}</span>}
          </button>
        </div>

        {/* category nav */}
        <nav className="pp-cats">
          <button className={"pp-chip" + (active === "todos" ? " on" : "")} onClick={() => setActive("todos")}>Todos</button>
          {DATA.categories.map(c => (
            <button key={c.id} className={"pp-chip" + (active === c.id ? " on" : "")} onClick={() => setActive(c.id)}>
              <i data-lucide={c.icon}></i>{c.name}
            </button>
          ))}
        </nav>
      </header>

      {/* hero */}
      {active === "todos" && !q && (
        <section className="pp-hero">
          <div className="pp-hero__text">
            <span className="pp-eyebrow">Alimentación consciente</span>
            <h1>Productos que <span>se venden</span> en tu negocio.</h1>
            <p>Distribuimos marcas saludables y artesanales a dietéticas, almacenes, kioscos y súper. Armá tu pedido y te pasamos disponibilidad y precios mayoristas.</p>
          </div>
          <div className="pp-hero__stats">
            <div><strong>{DATA.products.length}</strong><span>productos</span></div>
            <div><strong>{DATA.categories.length}</strong><span>categorías</span></div>
            <div><strong>+10</strong><span>marcas</span></div>
          </div>
        </section>
      )}

      {/* grid */}
      <main className="pp-main">
        {filtered.length === 0 && (
          <div className="pp-noresults">
            <i data-lucide="search-x"></i>
            <p>No encontramos productos para "{query}".</p>
          </div>
        )}
        {cats.map(c => {
          const prods = filtered.filter(p => p.cat === c.id);
          if (!prods.length) return null;
          return (
            <section className="pp-section" key={c.id} id={c.id}>
              <div className="pp-section__head">
                <div className="pp-section__icon"><i data-lucide={c.icon}></i></div>
                <div>
                  <h2>{c.name}</h2>
                  <p>{c.blurb}</p>
                </div>
                <span className="pp-section__count">{prods.length}</span>
              </div>
              <div className="pp-grid">
                {prods.map(p => <ProductCard key={p.id} p={p} cart={cart} onAdd={add} onSub={sub} />)}
              </div>
            </section>
          );
        })}
      </main>

      {/* footer service bar */}
      <footer className="pp-footer">
        <div className="pp-footer__blk"><i data-lucide="truck"></i><div>Entregas confiables<br /><b>en zona sur del GBA</b></div></div>
        <div className="pp-footer__blk"><i data-lucide="message-circle"></i><div>Atención mayorista<br /><b>@pypdistri</b></div></div>
        <div className="pp-footer__blk"><i data-lucide="leaf"></i><div>Saludable y natural<br /><b>marcas seleccionadas</b></div></div>
      </footer>

      {/* mobile order FAB */}
      {count > 0 && (
        <button className="pp-fab" onClick={() => setDrawer(true)}>
          <i data-lucide="shopping-basket"></i> Ver pedido · {count} · {formatPrice(total)}
        </button>
      )}

      {/* whatsapp contact button */}
      <a
        className="pp-wa-fab"
        href={`https://wa.me/${DATA.whatsapp}?text=${encodeURIComponent("¡Hola P&P! 👋 Tengo una consulta sobre el catálogo.")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Consultar por WhatsApp"
      >
        <i data-lucide="message-circle"></i>
      </a>

      <OrderDrawer open={drawer} onClose={() => setDrawer(false)} cart={cart} add={add} sub={sub} clear={clear} />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
