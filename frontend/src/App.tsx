import { useState } from "react";

/** Landing Capco – one-page, dark theme, responsive */
export default function App() {
  return (
    <div className="min-h-screen bg-[#0b0f14] text-zinc-100 scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ----------------------------- NAVBAR ----------------------------- */
function Navbar() {
  const [open, setOpen] = useState(false);
  const link =
    "text-sm text-zinc-300 hover:text-white transition-colors px-3 py-2";

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/60 bg-black/40 backdrop-blur">
      <div className="mx-auto max-w-6xl h-16 px-6 flex items-center justify-between">
        <a href="#home" className="font-semibold tracking-wide">
          CAPCO <span className="text-red-500">SRL</span>
        </a>

        {/* desktop */}
        <nav className="hidden md:flex items-center gap-2">
          <a href="#projects" className={link}>Proyectos</a>
          <a href="#about" className={link}>Nosotros</a>
          <a href="#contact" className={link}>Contacto</a>
        </nav>

        {/* burger */}
        <button
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-800 hover:bg-zinc-900"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
        >
          <div className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-zinc-300" />
            <span className="block h-0.5 w-5 bg-zinc-300" />
            <span className="block h-0.5 w-5 bg-zinc-300" />
          </div>
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <nav className="md:hidden border-t border-zinc-800 bg-black/70 backdrop-blur">
          <div className="mx-auto max-w-6xl px-6 py-3 flex flex-col">
            <a onClick={() => setOpen(false)} className={link} href="#projects">Proyectos</a>
            <a onClick={() => setOpen(false)} className={link} href="#about">Nosotros</a>
            <a onClick={() => setOpen(false)} className={link} href="#contact">Contacto</a>
          </div>
        </nav>
      )}
    </header>
  );
}

/* ------------------------------ HERO ------------------------------ */
function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden"
    >
      {/* glow rojo sutil */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(800px_400px_at_80%_-10%,rgba(239,68,68,0.25),transparent)]" />
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <p className="uppercase tracking-[0.25em] text-xs text-zinc-400">
          Constructora de lujo
        </p>
        <h1 className="mt-3 text-4xl sm:text-6xl font-semibold leading-tight">
          Diseñamos y construimos<br />
          <span className="text-zinc-400">tu próxima casa a medida</span>
        </h1>
        <p className="mt-5 max-w-2xl text-zinc-300">
          Proyecto integral, construcción premium y post-venta real. Si hay una falla,
          vamos nosotros. Entrega llave en mano.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="inline-flex items-center rounded-lg bg-red-600 hover:bg-red-500 px-6 py-3 font-medium"
          >
            Empezar proyecto
          </a>
          <a
            href="#projects"
            className="inline-flex items-center rounded-lg border border-zinc-700 hover:bg-zinc-900 px-6 py-3 font-medium"
          >
            Ver proyectos
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- PROJECTS ---------------------------- */
function Projects() {
  // Si ponés fotos en /public/projects, se muestran. Si no, se ve un placeholder lindo.
  const items = [
    "/projects/01.jpg",
    "/projects/02.jpg",
    "/projects/03.jpg",
    "/projects/04.jpg",
    "/projects/05.jpg",
    "/projects/06.jpg",
  ];

  return (
    <section id="projects" className="scroll-mt-20 mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <h2 className="text-2xl font-semibold mb-6">Proyectos</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((src, i) => (
          <ProjectCard key={i} src={src} alt={`Proyecto ${i + 1}`} />
        ))}
      </div>

      <p className="text-zinc-400 text-sm mt-4">
        *Reemplazá por tus imágenes en <code>/public/projects/</code> con los nombres del array.
      </p>
    </section>
  );
}

function ProjectCard({ src, alt }: { src: string; alt: string }) {
  // Card con fallback: si la imagen no existe, mostramos un degradé.
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-zinc-800">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900" />
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover transition-transform hover:scale-105"
        loading="lazy"
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
    </div>
  );
}

/* ------------------------------ ABOUT ----------------------------- */
function About() {
  return (
    <section id="about" className="scroll-mt-20 mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <h2 className="text-2xl font-semibold mb-6">Nosotros</h2>
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <p className="text-zinc-300 leading-relaxed">
          En <span className="font-medium">CAPCO SRL</span> integramos arquitectura,
          ingeniería y gestión de obra para lograr resultados de primer nivel.
          Trabajamos con materiales premium, control de calidad en cada etapa y
          un equipo obsesionado por los detalles. Nuestro enfoque es simple:
          <span className="text-zinc-200"> claridad en el proceso, plazos reales y una post-venta que responde.</span>
        </p>
        <div className="relative rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-800 to-zinc-900 h-60 flex items-center justify-center overflow-hidden">
  <img
    src="/img/nosotros.jpg"
    alt="Logo Capco SRL"
    className="object-contain max-h-full max-w-[70%] opacity-90 hover:opacity-100 transition-opacity duration-300"
  />
</div>

      </div>
    </section>
  );
}

/* ----------------------------- CONTACT ---------------------------- */
function Contact() {
  const [sending, setSending] = useState(false);
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [msg, setMsg] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mail.trim()) {
      setMsg("Completá nombre y email.");
      return;
    }
    try {
      setSending(true);
      // si más adelante conectás backend, mandamos el fetch acá
      await new Promise((r) => setTimeout(r, 800));
      setMsg("¡Gracias! Te escribimos en breve.");
      setName(""); setMail("");
    } catch {
      setMsg("Ups, no pudimos enviar.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 mx-auto max-w-6xl px-6 py-20">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-semibold">Contanos tu proyecto</h2>
          <p className="text-zinc-400 mt-2">
            Coordinemos una reunión y armamos tu plan a medida.
          </p>
          <ul className="mt-6 text-sm text-zinc-400 space-y-1">
            <li>• Zona: CABA y Norte</li>
            <li>• Presupuestos transparentes</li>
            <li>• Post-venta prioritaria</li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="bg-zinc-950/60 border border-zinc-800 rounded-2xl p-6 space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <input
              className="bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 outline-none focus:border-red-600"
              placeholder="Nombre y apellido *"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 outline-none focus:border-red-600"
              placeholder="Email *"
              type="email"
              value={mail}
              onChange={(e) => setMail(e.target.value)}
            />
          </div>
          <textarea
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 outline-none focus:border-red-600 min-h-[120px]"
            placeholder="Contanos idea, zona, metraje aproximado…"
          />
          <button
            disabled={sending}
            className="w-full rounded-lg bg-red-600 hover:bg-red-500 disabled:opacity-60 px-4 py-3 font-medium"
          >
            {sending ? "Enviando…" : "Enviar consulta"}
          </button>
          {msg && <div className="text-sm text-zinc-300">{msg}</div>}
        </form>
      </div>
    </section>
  );
}

/* ------------------------------ FOOTER ---------------------------- */
function Footer() {
  return (
    <footer className="border-t border-zinc-800/60">
      <div className="mx-auto max-w-6xl px-6 py-6 text-xs text-zinc-400 flex items-center justify-between">
        <span>© {new Date().getFullYear()} CAPCO SRL — Todos los derechos reservados.</span>
        <a href="#home" className="hover:text-zinc-200">Volver arriba ↑</a>
      </div>
    </footer>
  );
}
