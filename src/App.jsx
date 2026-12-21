import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  Heart,
  Plus,
  Minus,
  ShoppingBag,
  X,
  ArrowLeft,
  Settings,
  QrCode,
  Download,
  RotateCcw,
  Trash2,
  Edit3,
  Check,
  Image as ImageIcon,
  ExternalLink,
  UploadCloud,
} from "lucide-react";
import { supabase } from "./supabaseClient";

const LOCAL_SLUG = "plan-esencial";

const INITIAL_LOCAL = {
  slug: LOCAL_SLUG,
  nombre: "Dalai Lomo",
  direccion: "Ramón Carnicer 95, Providencia",
  accent: "#7FC241",
};

const INITIAL_CATEGORIES = [
  { id: "lomos", es: "Lomos", en: "Pork Loin", pt: "Lombo" },
  { id: "churrascos", es: "Churrascos", en: "Steak Sandwiches", pt: "Churrascos" },
  { id: "veggie", es: "Veggie y Seitán", en: "Veggie & Seitan", pt: "Vegano e Seitan" },
  { id: "acompanamientos", es: "Papas y Tablas", en: "Fries & Sharing", pt: "Batatas e Porções" },
  { id: "bebidas", es: "Cervezas y Tragos", en: "Beers & Drinks", pt: "Cervejas e Drinks" },
  { id: "promos", es: "Promociones", en: "Combos", pt: "Promoções" },
];

const SEED_ITEMS = [
  {
    local_slug: LOCAL_SLUG,
    cat: "lomos",
    name_es: "Lomito Italiano",
    name_en: "Italian Pork Loin",
    name_pt: "Lombo Italiano",
    desc_es: "Palta hass, tomate fresco y mayonesa casera en pan frica.",
    desc_en: "Hass avocado, fresh tomato and homemade mayo on soft roll.",
    desc_pt: "Abacate hass, tomate fresco e maionese caseira no pão macio.",
    price: 8300,
    available: true,
    featured: true,
    image: "",
  },
  {
    local_slug: LOCAL_SLUG,
    cat: "lomos",
    name_es: "Lomito Royal",
    name_en: "Royal Pork Loin",
    name_pt: "Lombo Royal",
    desc_es: "Cebolla caramelizada, queso cheddar, tomate y mayonesa.",
    desc_en: "Caramelized onion, cheddar cheese, tomato and mayo.",
    desc_pt: "Cebola caramelizada, queijo cheddar, tomate e maionese.",
    price: 8600,
    available: true,
    featured: true,
    image: "",
  },
  {
    local_slug: LOCAL_SLUG,
    cat: "lomos",
    name_es: "Lomito Ranchero",
    name_en: "Ranchero Pork Loin",
    name_pt: "Lombo Ranchero",
    desc_es: "Queso gauda, tocino, aros de cebolla y salsa BBQ.",
    desc_en: "Gouda cheese, bacon, onion rings and BBQ sauce.",
    desc_pt: "Queijo gouda, bacon, anéis de cebola e molho BBQ.",
    price: 8600,
    available: true,
    featured: false,
    image: "",
  },
  {
    local_slug: LOCAL_SLUG,
    cat: "churrascos",
    name_es: "Churrasco Italiano",
    name_en: "Italian Steak Sandwich",
    name_pt: "Churrasco Italiano",
    desc_es: "Láminas de vacuno, palta, tomate y mayonesa.",
    desc_en: "Sliced beef steak, avocado, tomato and mayo.",
    desc_pt: "Carne fatiada, abacate, tomate e maionese.",
    price: 8300,
    available: true,
    featured: true,
    image: "",
  },
  {
    local_slug: LOCAL_SLUG,
    cat: "veggie",
    name_es: "Seitán Italiano",
    name_en: "Italian Seitan (Vegan)",
    name_pt: "Seitan Italiano (Vegano)",
    desc_es: "Churrasco vegano de seitán con palta, tomate y mayo vegana.",
    desc_en: "Vegan seitan steak with avocado, tomato and vegan mayo.",
    desc_pt: "Churrasco vegano de seitan com abacate, tomate e maionese vegana.",
    price: 8300,
    available: true,
    featured: true,
    image: "",
  },
  {
    local_slug: LOCAL_SLUG,
    cat: "acompanamientos",
    name_es: "Chorrillana Normal",
    name_en: "Classic Chorrillana",
    name_pt: "Chorrillana Clássica",
    desc_es: "Dos hamburguesas, champiñones, papas fritas, cebolla frita, huevos fritos, pan y mayo.",
    desc_en: "Two patties, mushrooms, fries, fried onions, fried eggs, bread and mayo.",
    desc_pt: "Dois hambúrgueres, cogumelos, batata frita, cebola frita, ovos fritos, pão e maionese.",
    price: 14700,
    available: true,
    featured: true,
    image: "",
  },
  {
    local_slug: LOCAL_SLUG,
    cat: "bebidas",
    name_es: "Shop Heineken 500 cc",
    name_en: "Heineken Draft 500 ml",
    name_pt: "Chopp Heineken 500 ml",
    desc_es: "Schop helado de medio litro.",
    desc_en: "Ice-cold half-liter draft beer.",
    desc_pt: "Chopp bem gelado de meio litro.",
    price: 4000,
    available: true,
    featured: true,
    image: "",
  },
  {
    local_slug: LOCAL_SLUG,
    cat: "promos",
    name_es: "Lomito + Shop 500 cc",
    name_en: "Pork Loin + Draft 500 ml",
    name_pt: "Lombo + Chopp 500 ml",
    desc_es: "Combo clásico de sándwich más schop de medio litro.",
    desc_en: "Classic sandwich combo with half-liter draft beer.",
    desc_pt: "Combo clássico de sanduíche com chopp de meio litro.",
    price: 10500,
    available: true,
    featured: true,
    image: "",
  },
];

const UI = {
  es: {
    heroTop: "Encuentra lo Mejor",
    heroSub: "de Nuestra Carta",
    search: "Buscar plato o ingrediente...",
    all: "Todos",
    popular: "Destacados",
    soldOut: "Agotado",
    available: "Disponible",
    table: "Mesa",
    noteTitle: "Nota al mesero",
    noteEmpty: "Agrega platos con el botón + para mostrarlos al garzón.",
    totalEst: "Total estimado",
    clear: "Limpiar",
    showWaiter: "Muestra esta pantalla al garzón para pedir.",
    noResults: "No encontramos platos con esa búsqueda.",
    currencyNote: "",
  },
  en: {
    heroTop: "Find The Best",
    heroSub: "Food Around You",
    search: "Search your favorite food...",
    all: "All",
    popular: "Popular",
    soldOut: "Sold out",
    available: "Available",
    table: "Table",
    noteTitle: "Order note",
    noteEmpty: "Tap + on items to build a list to show your waiter.",
    totalEst: "Estimated total",
    clear: "Clear",
    showWaiter: "Show this screen to your waiter to order.",
    noResults: "No dishes match your search.",
    currencyNote: "Prices in USD are approximate. Payment is charged in CLP.",
  },
  pt: {
    heroTop: "Encontre o Melhor",
    heroSub: "do Nosso Cardápio",
    search: "Buscar prato ou ingrediente...",
    all: "Todos",
    popular: "Destaques",
    soldOut: "Esgotado",
    available: "Disponível",
    table: "Mesa",
    noteTitle: "Nota ao garçom",
    noteEmpty: "Toque em + nos pratos para montar seu pedido visual.",
    totalEst: "Total estimado",
    clear: "Limpar",
    showWaiter: "Mostre esta tela ao garçom para fazer seu pedido.",
    noResults: "Nenhum prato encontrado.",
    currencyNote: "Valores em BRL são referenciais. A cobrança no local é em CLP.",
  },
};

const FLAGS = [
  { code: "es", label: "ES", flag: "🇨🇱" },
  { code: "en", label: "EN", flag: "🇺🇸" },
  { code: "pt", label: "PT", flag: "🇧🇷" },
];

const EXCHANGE_RATES = {
  es: { rate: 1, currency: "CLP", locale: "es-CL", decimals: 0 },
  en: { rate: 950, currency: "USD", locale: "en-US", decimals: 2 },
  pt: { rate: 170, currency: "BRL", locale: "pt-BR", decimals: 2 },
};

const formatCLP = (amount) =>
  new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const formatPrice = (amountCLP, lang = "es") => {
  const cfg = EXCHANGE_RATES[lang] || EXCHANGE_RATES.es;
  const converted = (amountCLP || 0) / cfg.rate;

  return new Intl.NumberFormat(cfg.locale, {
    style: "currency",
    currency: cfg.currency,
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals,
  }).format(converted);
};

export default function App() {
  const [pathname, setPathname] = useState(
    typeof window !== "undefined" ? window.location.pathname : "/"
  );
  const [searchParams, setSearchParams] = useState(
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : new URLSearchParams()
  );

  const isAdminRoute =
    pathname.startsWith("/admin") || searchParams.get("modo") === "admin";
  const mesa = searchParams.get("mesa");

  const [localInfo, setLocalInfo] = useState(INITIAL_LOCAL);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    const [{ data: localData }, { data: platosData }] = await Promise.all([
      supabase.from("locales").select("*").eq("slug", LOCAL_SLUG).maybeSingle(),
      supabase
        .from("platos")
        .select("*")
        .eq("local_slug", LOCAL_SLUG)
        .order("id", { ascending: true }),
    ]);

    if (localData) setLocalInfo(localData);
    if (platosData) setItems(platosData);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();

    // Suscripción en tiempo real a cambios en Supabase
    const channel = supabase
      .channel("qr-eterno-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "platos" },
        () => fetchData()
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "locales" },
        () => fetchData()
      )
      .subscribe();

    const onPop = () => {
      setPathname(window.location.pathname);
      setSearchParams(new URLSearchParams(window.location.search));
    };
    window.addEventListener("popstate", onPop);

    return () => {
      supabase.removeChannel(channel);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center text-sm text-gray-700">
        Cargando carta...
      </div>
    );
  }

  if (isAdminRoute) {
    return (
      <AdminView
        localInfo={localInfo}
        setLocalInfo={setLocalInfo}
        items={items}
        refresh={fetchData}
      />
    );
  }

  return <ClientView localInfo={localInfo} items={items} mesa={mesa} />;
}

/* ==================== VISTA CLIENTE (PLAN ESENCIAL) ==================== */
function ClientView({ localInfo, items, mesa }) {
  const [activeCat, setActiveCat] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchCat = activeCat === "all" ? true : item.cat === activeCat;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        (item.name_es || "").toLowerCase().includes(q) ||
        (item.desc_es || "").toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [items, activeCat, query]);

  return (
    <div className="min-h-screen bg-white text-[#111827] font-sans">
      <div className="mx-auto max-w-md min-h-screen bg-white pb-16">
        <header className="sticky top-0 z-20 bg-white border-b border-gray-200 px-5 py-3.5 flex items-center justify-between">
          <div>
            <p className="font-bold text-base leading-tight">
              {localInfo.nombre}
            </p>
            {mesa && (
              <p className="text-[11px] font-medium text-gray-500">
                Mesa {mesa}
              </p>
            )}
          </div>
          <span className="text-[11px] font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
            Carta Digital
          </span>
        </header>

        <section className="px-5 pt-5 pb-3">
          <div className="flex items-center gap-2 bg-[#F2F3F5] rounded-xl px-3.5 py-2.5">
            <Search className="w-4 h-4 text-gray-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar plato..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
            />
            {query && (
              <button onClick={() => setQuery("")} className="text-gray-400">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </section>

        <section className="py-2">
          <div className="flex gap-2 overflow-x-auto px-5 pb-2">
            {[
              { id: "all", label: "Todos" },
              ...INITIAL_CATEGORIES.map((c) => ({ id: c.id, label: c.es })),
            ].map((pill) => {
              const active = activeCat === pill.id;
              return (
                <button
                  key={pill.id}
                  onClick={() => setActiveCat(pill.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#111827] text-white"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </section>

        <section className="px-5 pt-2 space-y-2.5">
          {filteredItems.length === 0 ? (
            <p className="text-center text-sm text-gray-400 py-10">
              No encontramos platos con esa búsqueda.
            </p>
          ) : (
            filteredItems.map((item) => (
              <article
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`flex items-center justify-between gap-3 border border-gray-200 rounded-xl p-3 cursor-pointer hover:bg-gray-50 transition ${
                  !item.available ? "opacity-55" : ""
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-14 h-14 rounded-lg bg-gray-100 overflow-hidden shrink-0 flex items-center justify-center">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name_es}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageIcon className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#111827] truncate">
                      {item.name_es}
                    </h3>
                    {item.desc_es && (
                      <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                        {item.desc_es}
                      </p>
                    )}
                    <p className="text-[11px] font-medium text-gray-400 mt-0.5">
                      {item.available ? "Disponible" : "Agotado"}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-extrabold tabular-nums text-[#111827] shrink-0">
                  {formatCLP(item.price)}
                </span>
              </article>
            ))
          )}
        </section>

        {selectedItem && (
          <div className="fixed inset-0 z-40 bg-black/40 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="w-full max-w-md bg-white rounded-t-2xl sm:rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-gray-500">
                  {selectedItem.available ? "Disponible" : "Agotado"}
                </span>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {selectedItem.image && (
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name_es}
                  className="w-full h-44 object-cover rounded-xl mb-3"
                />
              )}
              <h2 className="text-lg font-extrabold text-gray-900">
                {selectedItem.name_es}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {selectedItem.desc_es}
              </p>
              <p className="text-xl font-black mt-4 tabular-nums">
                {formatCLP(selectedItem.price)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== PANEL ADMIN (/admin) ==================== */
function AdminView({ localInfo, setLocalInfo, items, refresh }) {
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const publicUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/`
      : "https://dalailomo.linajestudio.cl/";

  const qrImgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
    publicUrl
  )}`;

  // 1. Buscador corregido (fuera del if (!session) y usando item.cat)
  const filteredItems = items.filter((item) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      (item.name_es || "").toLowerCase().includes(q) ||
      (item.cat || "").toLowerCase().includes(q)
    );
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) setAuthError("Correo o contraseña incorrectos.");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  // 2. Descarga automática del QR en PNG
  const handleDownloadQR = async (url, filename = "qr-menu.png") => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch (error) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const saveLocalField = async (patch) => {
    setLocalInfo((prev) => ({ ...prev, ...patch }));
    await supabase.from("locales").update(patch).eq("slug", LOCAL_SLUG);
  };

  const toggleAvailable = async (item) => {
    await supabase
      .from("platos")
      .update({ available: !item.available })
      .eq("id", item.id);
    refresh();
  };

  const deleteItem = async (id) => {
    await supabase.from("platos").delete().eq("id", id);
    refresh();
  };

  const seedMenu = async () => {
    setSaving(true);
    await supabase.from("platos").insert(SEED_ITEMS);
    await refresh();
    setSaving(false);
  };

  const saveItem = async (e) => {
    e.preventDefault();
    if (!editing.name_es?.trim()) return;
    setSaving(true);
    const payload = {
      local_slug: LOCAL_SLUG,
      cat: editing.cat,
      name_es: editing.name_es,
      name_en: editing.name_en || "",
      name_pt: editing.name_pt || "",
      desc_es: editing.desc_es || "",
      desc_en: editing.desc_en || "",
      desc_pt: editing.desc_pt || "",
      price: Number(editing.price) || 0,
      available: editing.available ?? true,
      featured: editing.featured ?? false,
      image: editing.image || "",
    };

    if (editing.id) {
      await supabase.from("platos").update(payload).eq("id", editing.id);
    } else {
      await supabase.from("platos").insert([payload]);
    }
    setEditing(null);
    setSaving(false);
    refresh();
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setEditing((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F8FA] text-gray-600 font-semibold">
        Verificando sesión...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F8FA] px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-4"
          style={{ textAlign: "left" }}
        >
          <div>
            <h1 className="text-xl font-black text-gray-900">Panel Admin</h1>
            <p className="text-xs text-gray-500 mt-1">
              Ingresa con tu correo y contraseña para editar tu carta.
            </p>
          </div>

          {authError && (
            <p className="text-xs font-semibold text-red-600 bg-red-50 px-3 py-2 rounded-lg">
              {authError}
            </p>
          )}

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Correo
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@tulocal.cl"
              className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-black"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-black text-white font-bold text-sm hover:bg-gray-800 transition"
          >
            Ingresar al panel
          </button>
        </form>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#F7F8FA] text-[#111827] font-sans pb-16"
      style={{ textAlign: "left" }}
    >
      <header className="sticky top-0 z-20 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between gap-2">
        <h1 className="text-lg font-extrabold text-gray-900 truncate">
          Panel Admin · {localInfo?.nombre || "Mi Local"}
        </h1>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`https://wa.me/56939566653?text=${encodeURIComponent(
              `Hola! Necesito ayuda con el panel admin de ${
                localInfo?.nombre || "mi carta digital"
              }.`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="px-3 py-2 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-bold transition whitespace-nowrap"
          >
            Soporte
          </a>

          <button
            onClick={handleLogout}
            className="px-3 py-2 rounded-full bg-red-50 text-red-600 hover:bg-red-100 text-xs font-bold transition whitespace-nowrap"
          >
            Salir
          </button>

          <a
            href={publicUrl}
            target="_blank"
            rel="noreferrer"
            className="px-3 py-2 rounded-full bg-gray-100 text-gray-900 hover:bg-gray-200 text-xs font-bold transition whitespace-nowrap"
          >
            Ver carta cliente
          </a>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 py-6 space-y-6">
        <div className="grid md:grid-cols-3 gap-5">
          <div className="md:col-span-2 bg-white rounded-2xl p-5 border border-gray-200 space-y-3">
            <h2 className="font-bold text-sm">Datos del local</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs text-gray-500">Nombre</span>
                <input
                  value={localInfo.nombre}
                  onChange={(e) => saveLocalField({ nombre: e.target.value })}
                  className="mt-1 w-full rounded-xl bg-[#F2F3F5] px-3 py-2 text-sm outline-none"
                />
              </label>
              <label className="block">
                <span className="text-xs text-gray-500">Color principal</span>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    type="color"
                    value={localInfo.accent}
                    onChange={(e) => saveLocalField({ accent: e.target.value })}
                    className="w-10 h-9 rounded-lg border-0 bg-transparent cursor-pointer"
                  />
                  <input
                    value={localInfo.accent}
                    onChange={(e) => saveLocalField({ accent: e.target.value })}
                    className="flex-1 rounded-xl bg-[#F2F3F5] px-3 py-2 text-sm outline-none"
                  />
                </div>
              </label>
            </div>
            <label className="block">
              <span className="text-xs text-gray-500">Dirección</span>
              <input
                value={localInfo.direccion || ""}
                onChange={(e) => saveLocalField({ direccion: e.target.value })}
                className="mt-1 w-full rounded-xl bg-[#F2F3F5] px-3 py-2 text-sm outline-none"
              />
            </label>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-200 flex flex-col items-center text-center">
            <div className="flex items-center gap-1.5 font-bold text-sm mb-2">
              <QrCode className="w-4 h-4" />
              QR Eterno
            </div>
            <img
              src={qrImgUrl}
              alt="QR del menú"
              className="w-32 h-32 rounded-xl border border-gray-100 p-1"
            />
            <p className="text-[11px] text-gray-400 mt-2 break-all">
              {publicUrl}
            </p>
            <button
              type="button"
              onClick={() =>
                handleDownloadQR(
                  qrImgUrl,
                  `qr-${(localInfo?.nombre || "menu")
                    .toLowerCase()
                    .replace(/\s+/g, "-")}.png`
                )
              }
              className="mt-3 px-4 py-2 rounded-full text-xs font-semibold text-white flex items-center gap-1.5"
              style={{ backgroundColor: localInfo.accent }}
            >
              <Download className="w-3.5 h-3.5" />
              Descargar QR (PNG)
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-200">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="font-bold text-sm text-gray-900">
              Platos ({filteredItems.length})
            </h2>
            <div className="flex items-center gap-2">
              {items.length === 0 && (
                <button
                  disabled={saving}
                  onClick={seedMenu}
                  className="px-4 py-2 rounded-full text-xs font-semibold bg-[#F2F3F5] text-[#111827] flex items-center gap-1.5"
                >
                  <UploadCloud className="w-3.5 h-3.5" />
                  Cargar menú inicial a Supabase
                </button>
              )}

              <button
                onClick={() =>
                  setEditing({
                    cat: "lomos",
                    name_es: "",
                    name_en: "",
                    name_pt: "",
                    desc_es: "",
                    desc_en: "",
                    desc_pt: "",
                    price: 8500,
                    available: true,
                    featured: false,
                    image: "",
                  })
                }
                className="px-4 py-2 rounded-full text-xs font-semibold text-white flex items-center gap-1.5"
                style={{ backgroundColor: localInfo.accent }}
              >
                <Plus className="w-3.5 h-3.5" />
                Nuevo plato
              </button>
            </div>
          </div>

          <div className="mb-4">
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="🔍 Buscar plato o categoría..."
              className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-black shadow-sm"
            />
          </div>

          <div className="space-y-2.5">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 bg-[#F7F8FA] rounded-xl p-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-full bg-white overflow-hidden flex items-center justify-center border border-gray-200 shrink-0">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name_es}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageIcon className="w-4 h-4 text-gray-700" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold truncate">{item.name_es}</p>
                    <p className="text-xs text-gray-500 tabular-nums">
                      {formatCLP(item.price)} · {item.cat}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleAvailable(item)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                      item.available
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {item.available ? "Disponible" : "Agotado"}
                  </button>
                  <button
                    onClick={() => setEditing({ ...item })}
                    className="p-2 rounded-full bg-white border border-gray-200 text-gray-600"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="p-2 rounded-full bg-white border border-gray-200 text-rose-500"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {editing && (
        <div className="fixed inset-0 z-40 bg-black/40 flex items-center justify-center p-4">
          <form
            onSubmit={saveItem}
            className="w-full max-w-lg bg-white rounded-2xl p-6 max-h-[90vh] overflow-y-auto space-y-3"
          >
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <h3 className="font-extrabold text-base">
                {editing.id ? "Editar plato" : "Nuevo plato"}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1.5 rounded-full bg-[#F2F3F5]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs text-gray-500">Categoría</span>
                <select
                  value={editing.cat}
                  onChange={(e) =>
                    setEditing((p) => ({ ...p, cat: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl bg-[#F2F3F5] px-3 py-2 text-sm outline-none"
                >
                  {INITIAL_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.es}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-xs text-gray-500">Precio (CLP)</span>
                <input
                  type="number"
                  value={editing.price}
                  onChange={(e) =>
                    setEditing((p) => ({
                      ...p,
                      price: Number(e.target.value) || 0,
                    }))
                  }
                  className="mt-1 w-full rounded-xl bg-[#F2F3F5] px-3 py-2 text-sm outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs text-gray-500">Nombre (ES) *</span>
              <input
                required
                value={editing.name_es}
                onChange={(e) =>
                  setEditing((p) => ({ ...p, name_es: e.target.value }))
                }
                className="mt-1 w-full rounded-xl bg-[#F2F3F5] px-3 py-2 text-sm outline-none"
              />
            </label>

            <div className="grid sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs text-gray-500">Nombre (EN)</span>
                <input
                  value={editing.name_en}
                  onChange={(e) =>
                    setEditing((p) => ({ ...p, name_en: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl bg-[#F2F3F5] px-3 py-2 text-sm outline-none"
                />
              </label>
              <label className="block">
                <span className="text-xs text-gray-500">Nombre (PT)</span>
                <input
                  value={editing.name_pt}
                  onChange={(e) =>
                    setEditing((p) => ({ ...p, name_pt: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl bg-[#F2F3F5] px-3 py-2 text-sm outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs text-gray-500">Descripción (ES)</span>
              <textarea
                rows={2}
                value={editing.desc_es}
                onChange={(e) =>
                  setEditing((p) => ({ ...p, desc_es: e.target.value }))
                }
                className="mt-1 w-full rounded-xl bg-[#F2F3F5] px-3 py-2 text-sm outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs text-gray-500">
                Foto (URL o subir archivo)
              </span>
              <input
                placeholder="https://... o /images/lomito.jpg"
                value={editing.image}
                onChange={(e) =>
                  setEditing((p) => ({ ...p, image: e.target.value }))
                }
                className="mt-1 w-full rounded-xl bg-[#F2F3F5] px-3 py-2 text-sm outline-none"
              />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="mt-2 text-xs text-gray-500"
              />
            </label>

            <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-full bg-[#F2F3F5] text-xs font-semibold"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-full text-xs font-semibold text-white flex items-center gap-1.5"
                style={{ backgroundColor: localInfo.accent }}
              >
                <Check className="w-3.5 h-3.5" />
                {saving ? "Guardando..." : "Guardar"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}