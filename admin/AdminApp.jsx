/* P&P — Panel de administración. App React. Monta en #root.
   Login con Supabase Auth (único usuario admin, creado a mano en el dashboard de Supabase).
   Tab Productos: CRUD completo (borrar = desactivar, soft-delete).
   Tab Ventas: solo lectura — lista de pedidos + resumen. */
const { useState, useEffect, useMemo } = React;
const sb = window.pypSupabase;

const CATEGORIES = [
  { id: "panificados", name: "Panificados" },
  { id: "galletas", name: "Galletas de Avena" },
  { id: "snacks", name: "Snacks & Crackers" },
  { id: "dulces", name: "Pastafrolas & Dulces" },
  { id: "alfajores", name: "Alfajores" },
  { id: "miel", name: "Miel Pampa" },
];

const priceFmt = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 });
function formatPrice(n) { return n == null ? "" : "$" + priceFmt.format(n); }
function slugify(s) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/* ---------- login ---------- */
function Login({ onLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async e => {
    e.preventDefault();
    setBusy(true); setError("");
    const { error } = await sb.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) { setError("Usuario o contraseña incorrectos."); return; }
    onLoggedIn();
  };

  return (
    <div className="ad-login">
      <form className="ad-login__card" onSubmit={submit}>
        <img src="assets/logo-truck-full-pub.png" alt="P&P Distribuidora" />
        <h1>Panel de administración</h1>
        <p>Ingresá con tu usuario para gestionar el catálogo y ver los pedidos.</p>
        {error && <div className="ad-error">{error}</div>}
        <div className="ad-field">
          <label>Email</label>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@pypdistri.com" />
        </div>
        <div className="ad-field">
          <label>Contraseña</label>
          <input type="password" required value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button className="ad-btn" type="submit" disabled={busy} style={{ width: "100%", justifyContent: "center" }}>
          {busy ? "Ingresando…" : "Ingresar"}
        </button>
      </form>
    </div>
  );
}

/* ---------- editor de variantes ---------- */
function VariantEditor({ variants, onChange }) {
  const rows = variants || [];
  const update = (i, patch) => {
    const next = rows.map((r, idx) => idx === i ? { ...r, ...patch } : r);
    onChange(next);
  };
  const add = () => onChange([...rows, { name: "", price: "" }]);
  const remove = i => onChange(rows.filter((_, idx) => idx !== i));
  return (
    <div className="ad-varlist">
      {rows.map((r, i) => (
        <div className="ad-varrow" key={i}>
          <input placeholder="Nombre de la variante" value={r.name || ""} onChange={e => update(i, { name: e.target.value })} />
          <input className="ad-varprice" type="number" placeholder="Precio (opc.)" value={r.price ?? ""} onChange={e => update(i, { price: e.target.value })} />
          <button type="button" className="ad-iconbtn" onClick={() => remove(i)} aria-label="Quitar"><i data-lucide="x"></i></button>
        </div>
      ))}
      <button type="button" className="ad-btn secondary" onClick={add}><i data-lucide="plus"></i> Agregar variante</button>
    </div>
  );
}

/* ---------- form de producto (alta/edición) ---------- */
function ProductForm({ product, onClose, onSaved }) {
  const isNew = !product;
  const [form, setForm] = useState(() => ({
    id: product?.id || "",
    cat: product?.cat || CATEGORIES[0].id,
    brand: product?.brand || "",
    name: product?.name || "",
    description: product?.description || "",
    tags: (product?.tags || []).join(", "),
    price: product?.price ?? "",
    variants: (product?.variants || []).map(v => typeof v === "string" ? { name: v, price: "" } : { name: v.name, price: v.price ?? "" }),
    img: product?.img || "",
    active: product?.active ?? true,
  }));
  const [useVariants, setUseVariants] = useState(!!(product?.variants && product.variants.length));
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = patch => setForm(f => ({ ...f, ...patch }));

  const uploadImage = async file => {
    setUploading(true); setError("");
    try {
      const ext = file.name.split(".").pop();
      const path = `${(form.id || slugify(form.name) || "producto")}-${Date.now()}.${ext}`;
      const { error: upErr } = await sb.storage.from("product-images").upload(path, file, { upsert: true });
      if (upErr) throw upErr;
      const { data } = sb.storage.from("product-images").getPublicUrl(path);
      set({ img: data.publicUrl });
    } catch (err) {
      setError("No se pudo subir la imagen: " + err.message);
    }
    setUploading(false);
  };

  const submit = async e => {
    e.preventDefault();
    setError("");
    const id = isNew ? slugify(form.id || form.name) : form.id;
    if (!id) { setError("Falta el nombre o el ID del producto."); return; }
    const payload = {
      id,
      cat: form.cat,
      brand: form.brand.trim(),
      name: form.name.trim(),
      description: form.description.trim(),
      tags: form.tags.split(",").map(t => t.trim()).filter(Boolean),
      price: useVariants ? null : (form.price === "" ? null : Number(form.price)),
      variants: useVariants
        ? form.variants.filter(v => v.name.trim()).map(v => v.price === "" ? { name: v.name.trim() } : { name: v.name.trim(), price: Number(v.price) })
        : null,
      img: form.img || null,
      active: form.active,
    };
    setSaving(true);
    const { error: saveErr } = await sb.from("products").upsert(payload);
    setSaving(false);
    if (saveErr) { setError("No se pudo guardar: " + saveErr.message); return; }
    onSaved();
  };

  return (
    <React.Fragment>
      <div className="ad-scrim on" onClick={onClose}></div>
      <aside className="ad-drawer on">
        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", height: "100%" }}>
          <div className="ad-drawer__head">
            <h2>{isNew ? "Nuevo producto" : "Editar producto"}</h2>
            <button type="button" className="ad-iconbtn" onClick={onClose} aria-label="Cerrar"><i data-lucide="x"></i></button>
          </div>
          <div className="ad-drawer__body">
            {error && <div className="ad-error">{error}</div>}

            {form.img && <img className="ad-imgpreview" src={form.img} alt="" />}
            <div className="ad-field">
              <label>Foto del producto</label>
              <input type="file" accept="image/*" onChange={e => e.target.files[0] && uploadImage(e.target.files[0])} />
              {uploading && <small>Subiendo imagen…</small>}
            </div>

            <div className="ad-row2">
              <div className="ad-field">
                <label>Categoría</label>
                <select value={form.cat} onChange={e => set({ cat: e.target.value })}>
                  {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="ad-field">
                <label>Marca</label>
                <input required value={form.brand} onChange={e => set({ brand: e.target.value })} />
              </div>
            </div>

            <div className="ad-field">
              <label>Nombre del producto</label>
              <input required value={form.name} onChange={e => set({ name: e.target.value })} />
            </div>

            {isNew && (
              <div className="ad-field">
                <label>ID (se genera solo si lo dejás vacío)</label>
                <input value={form.id} onChange={e => set({ id: e.target.value })} placeholder={slugify(form.name) || "ej: mm-integral"} />
                <small>Usá minúsculas y guiones, no se puede cambiar después.</small>
              </div>
            )}

            <div className="ad-field">
              <label>Descripción</label>
              <textarea value={form.description} onChange={e => set({ description: e.target.value })} rows={3} />
            </div>

            <div className="ad-field">
              <label>Tags (separados por coma)</label>
              <input value={form.tags} onChange={e => set({ tags: e.target.value })} placeholder="Artesanal, x12, Sin conservantes" />
            </div>

            <div className="ad-field">
              <div className="ad-checkrow">
                <input type="checkbox" id="useVariants" checked={useVariants} onChange={e => setUseVariants(e.target.checked)} />
                <label htmlFor="useVariants" style={{ margin: 0 }}>Este producto tiene variantes (sabor/tamaño a elegir)</label>
              </div>
            </div>

            {useVariants ? (
              <div className="ad-field">
                <label>Variantes</label>
                <VariantEditor variants={form.variants} onChange={v => set({ variants: v })} />
                <small>Si una variante no tiene precio propio, se usa el precio base de abajo (dejalo vacío si cada variante tiene el suyo).</small>
              </div>
            ) : null}

            {!useVariants && (
              <div className="ad-field">
                <label>Precio (ARS)</label>
                <input type="number" value={form.price} onChange={e => set({ price: e.target.value })} />
              </div>
            )}

            {!isNew && (
              <div className="ad-field">
                <div className="ad-checkrow">
                  <input type="checkbox" id="active" checked={form.active} onChange={e => set({ active: e.target.checked })} />
                  <label htmlFor="active" style={{ margin: 0 }}>Visible en el catálogo</label>
                </div>
              </div>
            )}
          </div>
          <div className="ad-drawer__foot">
            <button type="button" className="ad-btn secondary" onClick={onClose} style={{ flex: 1, justifyContent: "center" }}>Cancelar</button>
            <button type="submit" className="ad-btn" disabled={saving || uploading} style={{ flex: 1, justifyContent: "center" }}>
              {saving ? "Guardando…" : "Guardar"}
            </button>
          </div>
        </form>
      </aside>
    </React.Fragment>
  );
}

/* ---------- tab productos ---------- */
function ProductsTab() {
  const [products, setProducts] = useState(null);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null); // null=cerrado, {}=nuevo, product=editar
  const [error, setError] = useState("");

  const load = async () => {
    const { data, error } = await sb.from("products").select("*").order("cat").order("name");
    if (error) { setError(error.message); return; }
    setProducts(data);
  };
  useEffect(() => { load(); }, []);
  useEffect(() => { const t = setTimeout(() => window.lucide && lucide.createIcons(), 20); return () => clearTimeout(t); });

  const toggleActive = async p => {
    const { error } = await sb.from("products").update({ active: !p.active }).eq("id", p.id);
    if (error) { setError(error.message); return; }
    load();
  };

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => (products || []).filter(p =>
    !q || (p.name + " " + p.brand + " " + p.cat).toLowerCase().includes(q)
  ), [products, q]);

  return (
    <div>
      <div className="ad-toolbar">
        <input placeholder="Buscar producto…" value={query} onChange={e => setQuery(e.target.value)} />
        <button className="ad-btn" onClick={() => setEditing({})}><i data-lucide="plus"></i> Nuevo producto</button>
      </div>
      {error && <div className="ad-error">{error}</div>}
      {products === null ? (
        <div className="ad-loading">Cargando productos…</div>
      ) : filtered.length === 0 ? (
        <div className="ad-empty"><i data-lucide="package-search"></i><p>No hay productos.</p></div>
      ) : (
        <table className="ad-table">
          <thead>
            <tr><th></th><th>Producto</th><th>Categoría</th><th>Precio</th><th>Estado</th><th></th></tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className={p.active ? "" : "inactive"}>
                <td>{p.img ? <img className="ad-pimg" src={p.img} alt="" /> : null}</td>
                <td>
                  <div className="ad-pname">{p.name}</div>
                  <div className="ad-pbrand">{p.brand}</div>
                </td>
                <td>{CATEGORIES.find(c => c.id === p.cat)?.name || p.cat}</td>
                <td>{p.price != null ? formatPrice(p.price) : (p.variants ? "Según variante" : "—")}</td>
                <td><span className={"ad-badge" + (p.active ? "" : " off")}>{p.active ? "Activo" : "Oculto"}</span></td>
                <td>
                  <div className="ad-rowbtns">
                    <button className="ad-iconbtn" onClick={() => setEditing(p)} aria-label="Editar"><i data-lucide="pencil"></i></button>
                    <button className="ad-iconbtn" onClick={() => toggleActive(p)} aria-label={p.active ? "Ocultar" : "Mostrar"}>
                      <i data-lucide={p.active ? "eye-off" : "eye"}></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {editing !== null && (
        <ProductForm
          product={editing.id ? editing : null}
          onClose={() => setEditing(null)}
          onSaved={() => { setEditing(null); load(); }}
        />
      )}
    </div>
  );
}

/* ---------- tab ventas ---------- */
function SalesTab() {
  const [orders, setOrders] = useState(null);
  const [open, setOpen] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      const { data, error } = await sb.from("orders").select("*").order("created_at", { ascending: false });
      if (error) { setError(error.message); return; }
      setOrders(data);
    })();
  }, []);
  useEffect(() => { const t = setTimeout(() => window.lucide && lucide.createIcons(), 20); return () => clearTimeout(t); });

  const stats = useMemo(() => {
    if (!orders) return null;
    const now = new Date();
    const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startWeek = new Date(startToday); startWeek.setDate(startWeek.getDate() - 6);
    let today = { count: 0, total: 0 }, week = { count: 0, total: 0 };
    orders.forEach(o => {
      const d = new Date(o.created_at);
      if (d >= startToday) { today.count++; today.total += Number(o.total); }
      if (d >= startWeek) { week.count++; week.total += Number(o.total); }
    });
    return { today, week };
  }, [orders]);

  return (
    <div>
      {error && <div className="ad-error">{error}</div>}
      {orders === null ? (
        <div className="ad-loading">Cargando pedidos…</div>
      ) : (
        <React.Fragment>
          <div className="ad-stats">
            <div className="ad-stat"><strong>{stats.today.count}</strong><span>pedidos hoy</span></div>
            <div className="ad-stat"><strong>{formatPrice(stats.today.total)}</strong><span>total hoy</span></div>
            <div className="ad-stat"><strong>{stats.week.count}</strong><span>pedidos últimos 7 días</span></div>
            <div className="ad-stat"><strong>{formatPrice(stats.week.total)}</strong><span>total últimos 7 días</span></div>
          </div>

          {orders.length === 0 ? (
            <div className="ad-empty"><i data-lucide="inbox"></i><p>Todavía no llegaron pedidos.</p></div>
          ) : orders.map(o => {
            const isOpen = open === o.id;
            const date = new Date(o.created_at);
            return (
              <div className="ad-order" key={o.id}>
                <div className="ad-order__head" onClick={() => setOpen(isOpen ? null : o.id)}>
                  <i data-lucide={isOpen ? "chevron-down" : "chevron-right"}></i>
                  <div className="ad-order__meta">
                    <b>{o.comercio || "Sin nombre de comercio"}</b>{o.zona ? ` · ${o.zona}` : ""}
                    <br />{date.toLocaleString("es-AR")}
                  </div>
                  <div className="ad-order__total">{formatPrice(o.total)}</div>
                </div>
                {isOpen && (
                  <div className="ad-order__body">
                    {(o.items || []).map((it, i) => (
                      <div className="ad-order__item" key={i}>
                        <span>{it.qty}x {it.name}{it.variant ? ` · ${it.variant}` : ""} <span style={{ color: "var(--pp-ink-soft)" }}>({it.brand})</span></span>
                        <span>{it.line_total != null ? formatPrice(it.line_total) : ""}</span>
                      </div>
                    ))}
                    {o.comentario && <div className="ad-order__item"><span>Comentario</span><span>{o.comentario}</span></div>}
                  </div>
                )}
              </div>
            );
          })}
        </React.Fragment>
      )}
    </div>
  );
}

/* ---------- shell ---------- */
function Shell({ onLogout }) {
  const [tab, setTab] = useState("productos");
  return (
    <React.Fragment>
      <header className="ad-header">
        <div className="ad-header__inner">
          <img src="assets/logo-truck-full-pub.png" alt="P&P Distribuidora" />
          <div className="ad-header__title">Panel de administración</div>
          <button className="ad-logout" onClick={onLogout}>Cerrar sesión</button>
        </div>
        <nav className="ad-tabs">
          <button className={"ad-tab" + (tab === "productos" ? " on" : "")} onClick={() => setTab("productos")}>Productos</button>
          <button className={"ad-tab" + (tab === "ventas" ? " on" : "")} onClick={() => setTab("ventas")}>Ventas</button>
        </nav>
      </header>
      <main className="ad-main">
        {tab === "productos" ? <ProductsTab /> : <SalesTab />}
      </main>
    </React.Fragment>
  );
}

/* ---------- main app ---------- */
function App() {
  const [session, setSession] = useState(undefined); // undefined=cargando, null=sin sesión

  useEffect(() => {
    sb.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = sb.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  if (session === undefined) return <div className="ad-loading">Cargando…</div>;
  if (!session) return <Login onLoggedIn={() => {}} />;
  return <Shell onLogout={() => sb.auth.signOut()} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
