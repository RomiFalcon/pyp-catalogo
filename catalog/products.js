/* P&P Distribuidora — datos del catálogo.
   Expuesto en window.PYP_CATALOG. Las categorías son fijas (no se editan desde el admin);
   los productos se traen de Supabase (tabla `products`, solo los activos) apenas carga la página.
   Dispara el evento "pyp-catalog-ready" en window cuando los datos están listos —
   index.html usa ese evento para recién ahí cargar CatalogApp.jsx. */

window.PYP_CATALOG = {
  whatsapp: "5491122924625",
  categories: [
    { id: "panificados", name: "Panificados", icon: "wheat", blurb: "Masa madre, panes, buns Pazzi y pizzetas artesanales de alta rotación." },
    { id: "galletas", name: "Galletas de Avena", icon: "cookie", blurb: "Mom's: plant based, sin conservantes. Caja surtida y línea proteica." },
    { id: "snacks", name: "Snacks & Crackers", icon: "popcorn", blurb: "Para picar y para el mostrador. 100% artesanal." },
    { id: "dulces", name: "Pastafrolas & Dulces", icon: "cake", blurb: "Pastafrolas, pepas y galletitas artesanales." },
    { id: "alfajores", name: "Alfajores", icon: "candy", blurb: "Alfajores y cuadrados, varios con línea sin TACC." },
    { id: "miel", name: "Miel Pampa", icon: "hexagon", blurb: "Miel pura de pradera: sólida, líquida y en panal." },
  ],
  products: [],
};

(async function loadCatalogFromSupabase() {
  try {
    const { data, error } = await window.pypSupabase
      .from("products")
      .select("*")
      .eq("active", true)
      .order("created_at", { ascending: true });
    if (error) throw error;
    window.PYP_CATALOG.products = (data || []).map(row => ({
      id: row.id,
      cat: row.cat,
      brand: row.brand,
      name: row.name,
      img: row.img,
      desc: row.description,
      tags: row.tags || [],
      price: row.price,
      variants: row.variants || undefined,
    }));
  } catch (err) {
    console.error("No se pudo cargar el catálogo desde Supabase:", err);
  }
  window.dispatchEvent(new Event("pyp-catalog-ready"));
})();
