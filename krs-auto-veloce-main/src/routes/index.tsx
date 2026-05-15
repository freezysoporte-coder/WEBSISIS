import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Wrench,
  PaintBucket,
  Gauge,
  Cog,
  Square,
  Cpu,
  MapPin,
  BatteryCharging,
  Star,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Phone,
  Clock,
  ShieldCheck,
  Car,
  CheckCircle2,
  Menu,
  X,
} from "lucide-react";
import logo from "@/assets/logo-krs.png";
import hero from "@/assets/hero-workshop.jpg";
import about from "@/assets/about-workshop.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import g7 from "@/assets/gallery-7.jpg";
import g8 from "@/assets/gallery-8.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Talleres KRS Automoción — Taller mecánico en Sevilla" },
      {
        name: "description",
        content:
          "Taller de confianza en Sevilla. Mecánica general, chapa y pintura, diagnosis, neumáticos y vehículos eléctricos. Pide tu cita en Talleres KRS.",
      },
      { property: "og:title", content: "Talleres KRS Automoción — Sevilla" },
      {
        property: "og:description",
        content:
          "Mecánica general, chapa, pintura, diagnosis y mucho más. Más de 15 años cuidando tu coche en Sevilla.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

const services = [
  { icon: Wrench, name: "Mecánica General", desc: "Mantenimiento, revisiones y reparaciones de motor." },
  { icon: PaintBucket, name: "Chapa y Pintura", desc: "Reparación de carrocería con acabado de fábrica." },
  { icon: Gauge, name: "Alineación y Neumáticos", desc: "Equilibrado, alineación y montaje de cualquier marca." },
  { icon: Cog, name: "Cajas de Cambio", desc: "Diagnóstico, reparación y sustitución completa." },
  { icon: Square, name: "Lunas", desc: "Sustitución y reparación de parabrisas y lunas." },
  { icon: Cpu, name: "Centralitas", desc: "Programación, codificación y reparación electrónica." },
  { icon: MapPin, name: "Geolocalización", desc: "Instalación de sistemas GPS para tu vehículo." },
  { icon: BatteryCharging, name: "Vehículos Eléctricos", desc: "Diagnosis y mantenimiento especializado EV." },
];

const carousel = [g1, g2, g3, g4, g5];
const gallery = [g2, g1, g5, g3, g6, g4, g7, g8];

const reviews = [
  { name: "Javier M.", text: "Trato excelente y trabajo impecable. Me arreglaron la chapa y quedó como nuevo. Volveré sin dudarlo." },
  { name: "Lucía R.", text: "Profesionales de verdad. Diagnosticaron el problema en minutos y el precio fue muy justo." },
  { name: "Antonio P.", text: "Llevo años llevando mi coche aquí. Honestos, rápidos y siempre dan la cara. 100% recomendable." },
  { name: "María G.", text: "Me cambiaron la luna en el día. Atención cercana y precios claros. Muy contenta." },
  { name: "David L.", text: "El mejor taller de Sevilla. Saben de eléctricos y eso hoy en día es difícil de encontrar." },
];

const faqs = [
  { q: "¿Trabajáis con todas las marcas?", a: "Sí. Reparamos todas las marcas y modelos, tanto vehículos nacionales como de importación." },
  { q: "¿Usáis piezas originales?", a: "Trabajamos exclusivamente con piezas originales o de equivalente OEM para garantizar la durabilidad y seguridad." },
  { q: "¿Cuánto tarda una reparación?", a: "Depende del tipo de intervención. Te damos un plazo estimado en el momento del presupuesto, sin sorpresas." },
  { q: "¿Hacéis diagnosis de vehículos eléctricos?", a: "Sí. Contamos con equipos y técnicos certificados para vehículos eléctricos e híbridos." },
  { q: "¿Dónde estáis ubicados?", a: "Pol. Ind. Parsi, C/ Parsi 11, Nave 10 — 41016 Sevilla. Disponemos de fácil acceso y aparcamiento." },
  { q: "¿Necesito pedir cita?", a: "Recomendamos pedir cita previa para garantizar disponibilidad. Puedes hacerlo desde el formulario o por teléfono." },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Logo({ className = "", size = 48 }: { className?: string; size?: number }) {
  return (
    <a href="#inicio" className={`flex items-center ${className}`}>
      <img
        src={logo}
        alt="Talleres KRS Automoción"
        className="object-contain"
        style={{ height: size, width: "auto" }}
        width={size}
        height={size}
      />
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["Inicio", "#inicio"],
    ["Servicios", "#servicios"],
    ["Galería", "#galeria"],
    ["Reseñas", "#resenas"],
    ["FAQ", "#faq"],
    ["Contacto", "#contacto"],
  ] as const;
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled ? "bg-background/85 backdrop-blur border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10 h-20 flex items-center justify-between">
        <Logo size={72} />
        <nav className="hidden lg:flex items-center gap-8">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-italic-display text-sm tracking-wider text-foreground/75 hover:text-primary transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#contacto"
          className="hidden lg:inline-flex text-italic-display text-sm bg-primary text-primary-foreground px-5 py-2.5 hover:bg-primary/90 transition-colors"
        >
          Pedir Cita
        </a>
        <button className="lg:hidden text-foreground" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur">
          <div className="px-5 py-4 flex flex-col gap-4">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="text-italic-display text-foreground/80 hover:text-primary"
              >
                {label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="text-italic-display text-center bg-primary text-primary-foreground px-5 py-3"
            >
              Pedir Cita
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen pt-24 pb-12 overflow-hidden hex-bg">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `linear-gradient(120deg, oklch(0.16 0 0 / 0.85), oklch(0.13 0 0 / 0.6)), url(${hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-6rem)]">
        <div className="fade-in">
          <div className="inline-flex items-center gap-2 border border-primary/40 px-3 py-1.5 mb-6">
            <span className="h-1.5 w-1.5 bg-primary" />
            <span className="text-italic-display text-xs tracking-widest text-primary">
              Taller de confianza en Sevilla
            </span>
          </div>
          <h1 className="text-italic-display text-5xl sm:text-6xl lg:text-7xl leading-[0.9]">
            Tu coche
            <br />
            en las <span className="text-primary">mejores</span>
            <br />
            manos.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-lg">
            Mecánica general, chapa, pintura, diagnosis y mucho más. Más de 15 años poniendo a punto los coches de Sevilla.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contacto"
              className="text-italic-display bg-primary text-primary-foreground px-7 py-4 hover:bg-primary/90 transition-colors red-glow"
            >
              Solicitar Cita
            </a>
            <a
              href="#servicios"
              className="text-italic-display border border-foreground/30 px-7 py-4 hover:border-primary hover:text-primary transition-colors"
            >
              Ver Servicios
            </a>
          </div>
        </div>
        <div className="fade-in lg:justify-self-end w-full max-w-md">
          <ContactCard />
        </div>
      </div>
    </section>
  );
}

function ContactCard() {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="bg-surface/80 backdrop-blur border border-border p-7 lg:p-8 relative"
    >
      <div className="absolute top-0 left-0 w-12 h-1 bg-primary" />
      <h3 className="text-italic-display text-2xl mb-1">¿Necesitas una cita?</h3>
      <p className="text-sm text-muted-foreground mb-6">Te respondemos en menos de 24h.</p>
      {sent ? (
        <div className="flex items-start gap-3 py-8">
          <CheckCircle2 className="text-primary mt-0.5" />
          <div>
            <p className="text-italic-display text-lg">¡Consulta enviada!</p>
            <p className="text-sm text-muted-foreground">Nos pondremos en contacto contigo muy pronto.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <input
            required
            placeholder="Nombre"
            className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
          />
          <input
            required
            type="tel"
            placeholder="Teléfono"
            className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
          />
          <select
            required
            defaultValue=""
            className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
          >
            <option value="" disabled>
              Servicio
            </option>
            {services.map((s) => (
              <option key={s.name}>{s.name}</option>
            ))}
          </select>
          <textarea
            placeholder="Mensaje (opcional)"
            rows={3}
            className="w-full bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none"
          />
          <button
            type="submit"
            className="w-full text-italic-display bg-primary text-primary-foreground py-3.5 hover:bg-primary/90 transition-colors"
          >
            Enviar consulta
          </button>
        </div>
      )}
    </form>
  );
}

function TrustBar() {
  const items = [
    { icon: Wrench, text: "Más de 15 años de experiencia" },
    { icon: ShieldCheck, text: "Piezas originales garantizadas" },
    { icon: Car, text: "Todas las marcas" },
    { icon: Star, text: "Clientes satisfechos" },
  ];
  return (
    <section className="border-y border-border bg-surface/40">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-3">
            <Icon className="text-primary shrink-0" size={22} />
            <span className="text-sm text-foreground/80 font-medium">{text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="hex-bg-soft py-24">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="reveal mb-14 max-w-2xl">
          <span className="text-italic-display text-primary text-sm tracking-widest">— 01 / Servicios</span>
          <h2 className="text-italic-display text-4xl lg:text-6xl mt-3">Nuestros servicios</h2>
          <p className="mt-4 text-muted-foreground">
            Cubrimos todo lo que tu coche necesita, desde el mantenimiento básico hasta las reparaciones más exigentes.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {services.map(({ icon: Icon, name, desc }, i) => (
            <div
              key={name}
              className="reveal group bg-background hover:bg-surface p-7 border-l-2 border-transparent hover:border-primary transition-all relative"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <Icon className="text-primary mb-5 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="text-italic-display text-xl mb-2">{name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ boxShadow: "inset 0 0 60px -20px oklch(0.55 0.22 27 / 0.4)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhotoCarousel() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % carousel.length), 4500);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="relative h-[60vh] min-h-[420px] overflow-hidden bg-background">
      {carousel.map((src, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === idx ? 1 : 0 }}
        >
          <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/60" />
        </div>
      ))}
      <div className="relative h-full max-w-7xl mx-auto px-5 lg:px-10 flex items-end pb-12">
        <div className="reveal max-w-xl">
          <span className="text-italic-display text-primary text-sm tracking-widest">— En el taller</span>
          <h3 className="text-italic-display text-4xl lg:text-5xl mt-2">Donde la precisión se siente.</h3>
        </div>
      </div>
      <button
        onClick={() => setIdx((i) => (i - 1 + carousel.length) % carousel.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 hover:text-primary text-foreground/70 transition-colors"
        aria-label="Anterior"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={() => setIdx((i) => (i + 1) % carousel.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 hover:text-primary text-foreground/70 transition-colors"
        aria-label="Siguiente"
      >
        <ChevronRight size={28} />
      </button>
      <div className="absolute bottom-6 right-6 flex gap-2">
        {carousel.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`h-1 transition-all ${i === idx ? "w-10 bg-primary" : "w-5 bg-foreground/30"}`}
            aria-label={`Ir a ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="py-24 hex-bg-soft">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="reveal relative">
          <img src={about} alt="Interior del taller KRS" loading="lazy" className="w-full aspect-[4/5] object-cover" />
          <div className="absolute -bottom-5 -right-5 hidden md:block bg-primary text-primary-foreground px-6 py-4">
            <div className="text-italic-display text-3xl">+15</div>
            <div className="text-xs tracking-wider">AÑOS DE OFICIO</div>
          </div>
        </div>
        <div className="reveal">
          <span className="text-italic-display text-primary text-sm tracking-widest">— 02 / Sobre KRS</span>
          <div className="mt-3 flex gap-5">
            <div className="w-1 bg-primary shrink-0" />
            <div>
              <h2 className="text-italic-display text-4xl lg:text-5xl">Nuestro compromiso</h2>
              <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
                En Talleres KRS usamos únicamente <span className="text-foreground">piezas originales</span> y las últimas
                tecnologías de diagnosis para garantizar la <span className="text-foreground">seguridad</span> y
                durabilidad de tu vehículo.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Trabajamos con presupuestos claros, plazos cumplidos y un trato directo. Tu coche sale de aquí como debe:
                a punto, listo y sin sorpresas.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6 max-w-md">
                <div>
                  <div className="text-italic-display text-3xl text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Piezas originales</div>
                </div>
                <div>
                  <div className="text-italic-display text-3xl text-primary">24h</div>
                  <div className="text-sm text-muted-foreground">Diagnosis express</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="galeria" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="reveal flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-italic-display text-primary text-sm tracking-widest">— 03 / Galería</span>
            <h2 className="text-italic-display text-4xl lg:text-5xl mt-3">Galería de trabajos</h2>
          </div>
          <p className="text-muted-foreground max-w-sm">Una muestra de nuestro día a día en boxes.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {gallery.map((src, i) => (
            <a
              key={i}
              href={src}
              target="_blank"
              rel="noreferrer"
              className={`reveal group relative overflow-hidden bg-surface ${
                i % 5 === 0 ? "row-span-2 aspect-[3/4] md:aspect-auto" : "aspect-square"
              }`}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <img
                src={src}
                alt={`Trabajo ${i + 1}`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/30 transition-colors" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    ref.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  };
  return (
    <section id="resenas" className="py-24 hex-bg-soft">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="reveal flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-italic-display text-primary text-sm tracking-widest">— 04 / Reseñas</span>
            <h2 className="text-italic-display text-4xl lg:text-5xl mt-3">Lo que dicen nuestros clientes</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => scroll(-1)} className="border border-border p-3 hover:border-primary hover:text-primary transition-colors" aria-label="Anterior">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => scroll(1)} className="border border-border p-3 hover:border-primary hover:text-primary transition-colors" aria-label="Siguiente">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        <div ref={ref} className="reveal flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-none">
          {reviews.map((r, i) => (
            <article
              key={i}
              className="snap-start shrink-0 w-[320px] md:w-[380px] bg-surface border border-border p-7 flex flex-col"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={16} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground/85 leading-relaxed flex-1">"{r.text}"</p>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <div>
                  <div className="text-italic-display">{r.name}</div>
                  <div className="text-xs text-muted-foreground">Cliente verificado</div>
                </div>
                <div className="text-xs text-muted-foreground tracking-wider">★ Google</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-5 lg:px-10">
        <div className="reveal text-center mb-14">
          <span className="text-italic-display text-primary text-sm tracking-widest">— 05 / FAQ</span>
          <h2 className="text-italic-display text-4xl lg:text-5xl mt-3">Preguntas frecuentes</h2>
        </div>
        <div className="space-y-px">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="reveal border-t" style={{ borderColor: isOpen ? "oklch(0.55 0.22 27)" : undefined }}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left group"
                >
                  <span className={`text-italic-display text-lg lg:text-xl transition-colors ${isOpen ? "text-primary" : "group-hover:text-primary"}`}>
                    {f.q}
                  </span>
                  <ChevronDown
                    className={`shrink-0 transition-transform ${isOpen ? "rotate-180 text-primary" : "text-muted-foreground"}`}
                    size={20}
                  />
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{ maxHeight: isOpen ? 200 : 0 }}
                >
                  <p className="text-muted-foreground pb-6 pr-12">{f.a}</p>
                </div>
              </div>
            );
          })}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="contacto" className="hex-bg py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
      <div className="relative max-w-5xl mx-auto px-5 lg:px-10 text-center">
        <div className="reveal">
          <span className="text-italic-display text-primary text-sm tracking-widest">— Tu cita</span>
          <h2 className="text-italic-display text-4xl sm:text-5xl lg:text-7xl mt-4 leading-[0.95]">
            ¿Listo para poner
            <br />
            tu coche <span className="text-primary">a punto</span>?
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
            Pide tu cita ahora y cuéntanos qué necesita tu vehículo. Te respondemos rápido.
          </p>
          <a
            href="tel:+34954000000"
            className="inline-flex mt-10 text-italic-display bg-primary text-primary-foreground px-10 py-5 text-lg hover:bg-primary/90 transition-colors red-glow"
          >
            Solicitar Cita Ahora
          </a>
          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Phone size={14} className="text-primary" /> 954 00 00 00
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-primary" /> Pol. Ind. Parsi, C/ Parsi 11, Nave 10 — Sevilla
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background py-14">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-5 text-sm text-muted-foreground max-w-xs">
            Taller mecánico multimarca en Sevilla. Mecánica, chapa, pintura, electrónica y vehículos eléctricos.
          </p>
        </div>
        <div>
          <h4 className="text-italic-display text-sm tracking-wider mb-4 flex items-center gap-2">
            <Clock size={14} className="text-primary" /> Horario
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Lun – Jue: 8:00–14:00 / 16:00–19:00</li>
            <li>Viernes: 7:00–15:00</li>
            <li>Sáb – Dom: Cerrado</li>
          </ul>
        </div>
        <div>
          <h4 className="text-italic-display text-sm tracking-wider mb-4">Enlaces</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#servicios" className="hover:text-primary">Servicios</a></li>
            <li><a href="#contacto" className="hover:text-primary">Contacto</a></li>
            <li><a href="#faq" className="hover:text-primary">FAQ</a></li>
          </ul>
          <p className="mt-6 text-xs text-muted-foreground flex items-start gap-2">
            <MapPin size={12} className="text-primary mt-0.5 shrink-0" />
            Pol. Ind. Parsi, C/ Parsi 11, Nave 10 — 41016 Sevilla
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-5 lg:px-10 mt-12 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} Talleres KRS Automoción. Todos los derechos reservados.</span>
        <span className="text-italic-display tracking-widest">SEVILLA · ES</span>
      </div>
    </footer>
  );
}

function Home() {
  useReveal();
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <PhotoCarousel />
        <About />
        <Gallery />
        <Reviews />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
