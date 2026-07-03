import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValue, useMotionTemplate, type Variants } from "framer-motion";
import {
  Smartphone, Battery, Cpu, Wrench, ShieldCheck, Zap, Sparkles, Wifi, Bluetooth,
  ScanFace, Signal, Cable, Volume2, Headphones, Watch, BatteryCharging, CreditCard,
  MessageCircle, ArrowUp, ArrowRight, Check, Clock, Truck, Award, Package,
  Microscope, Instagram, MapPin, Mail, Phone, Music2, ChevronRight, Camera,
} from "lucide-react";
import heroAsset from "@/assets/hero-workbench-new.png.asset.json";
import QuoteModal, { openQuote } from "@/components/QuoteModal";
const heroImg = heroAsset.url;
import logoImg from "@/assets/logo-tiago-smart.png";
import svcTela from "@/assets/svc-tela.jpg";
import svcVidro from "@/assets/svc-vidro.jpg";
import svcBateria from "@/assets/svc-bateria.jpg";
import svcConector from "@/assets/svc-conector.jpg";
import svcPlaca from "@/assets/svc-placa.jpg";
import svcSoftware from "@/assets/svc-software.jpg";
import svcApple from "@/assets/svc-apple.jpg";
import svcFaceid from "@/assets/svc-faceid.jpg";
import svcBluetooth from "@/assets/svc-bluetooth.jpg";
import svcWifi from "@/assets/svc-wifi.jpg";
import svcSinal from "@/assets/svc-sinal.jpg";
import svcCamera from "@/assets/svc-camera.jpg";
import svcAltofalante from "@/assets/svc-altofalante.jpg";
import accCapinhas from "@/assets/acc-capinhas.jpg";
import accPeliculas from "@/assets/acc-peliculas.jpg";
import accCarregador from "@/assets/acc-carregador.jpg";
import accCabos from "@/assets/acc-cabos.jpg";
import accFones from "@/assets/acc-fones.jpg";
import accCaixas from "@/assets/acc-caixas.jpg";
import accSmartwatch from "@/assets/acc-smartwatch.jpg";
import accPowerbank from "@/assets/acc-powerbank.jpg";
import accChip from "@/assets/acc-chip.jpg";
import accSmartphones from "@/assets/acc-smartphones.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tiago Smart — Assistência Técnica Especializada em Smartphones | Campinas" },
      { name: "description", content: "Assistência técnica premium em smartphones com garantia de 6 meses. Especialistas Apple, reparo no mesmo dia, peças de alta qualidade. Campinas - SP." },
      { property: "og:title", content: "Tiago Smart — Assistência Técnica Especializada em Smartphones" },
      { property: "og:description", content: "Reparo profissional de smartphones com garantia. Especialistas Apple em Campinas - SP." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: LandingPage,
});

/* ── Constants ── */
const WHATSAPP = "https://wa.me/5519991146096?text=" + encodeURIComponent("Olá! Vim pelo site e gostaria de solicitar um orçamento.");
const wa = (label?: string) =>
  "https://wa.me/5519991146096?text=" + encodeURIComponent(label ? `Olá! Vim pelo site e gostaria de saber sobre: ${label}.` : "Olá! Vim pelo site e gostaria de solicitar um orçamento.");


/* ── Preloader ── */
function Preloader() {
  const [seen, setSeen] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("ts_intro_seen")) {
      setSeen(true);
      setGone(true);
      document.body.style.overflow = "auto";
      return;
    }
    const t = setTimeout(() => {
      setGone(true);
      sessionStorage.setItem("ts_intro_seen", "1");
    }, 1750);
    return () => clearTimeout(t);
  }, []);
  if (seen) return null;
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: gone ? 0 : 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => gone && document.body.style.setProperty("overflow", "auto")}
      style={{ pointerEvents: gone ? "none" : "auto", perspective: 1400 }}
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black"
    >
      <motion.img
        src={logoImg}
        alt="Tiago Smart"
        initial={{ opacity: 0, scale: 0.18, z: -900, filter: "blur(14px)" }}
        animate={
          gone
            ? { opacity: 0, scale: 0.92, z: 0, filter: "blur(2px)" }
            : { opacity: 1, scale: 1, z: 0, filter: "blur(0px)" }
        }
        transition={{
          duration: gone ? 0.45 : 1.35,
          ease: gone ? [0.4, 0, 1, 1] : [0.16, 1, 0.3, 1],
        }}
        style={{ transformStyle: "preserve-3d", willChange: "transform, opacity, filter" }}
        className="w-52 md:w-64 h-auto object-contain drop-shadow-[0_0_60px_rgba(19,153,240,0.55)]"
      />
    </motion.div>
  );
}


/* ── Mouse-follow glow ── */
function MouseGlow() {
  const x = useMotionValue(-500), y = useMotionValue(-500);
  useEffect(() => {
    const m = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, [x, y]);
  const bg = useMotionTemplate`radial-gradient(600px circle at ${x}px ${y}px, rgba(19,153,240,0.10), transparent 40%)`;
  return <motion.div style={{ background: bg }} className="pointer-events-none fixed inset-0 z-[1]" />;
}

/* ── Particles background ── */
function Particles() {
  const dots = Array.from({ length: 40 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((_, i) => {
        const left = (i * 137) % 100;
        const top = (i * 79) % 100;
        const size = 1 + (i % 3);
        const delay = (i % 10) * 0.4;
        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#1399F0]"
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, boxShadow: "0 0 8px #1399F0" }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 6 + (i % 4), repeat: Infinity, delay, ease: "easeInOut" }}
          />
        );
      })}
    </div>
  );
}

/* ── Reveal on scroll ── */
const revealVariants: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
  show:   { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      variants={revealVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Tilt card ── */
type TiltVariant = "dark" | "light";
function TiltCard({
  children,
  className = "",
  variant = "dark",
  padded = true,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: TiltVariant;
  padded?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 200, damping: 20 });
  const ry = useSpring(0, { stiffness: 200, damping: 20 });
  const gx = useMotionValue(50), gy = useMotionValue(50);
  const glowColor = variant === "light" ? "rgba(19,153,240,0.12)" : "rgba(19,153,240,0.18)";
  const bg = useMotionTemplate`radial-gradient(400px circle at ${gx}% ${gy}%, ${glowColor}, transparent 60%)`;

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 8);
    rx.set(-(py - 0.5) * 8);
    gx.set(px * 100); gy.set(py * 100);
  };
  const reset = () => { rx.set(0); ry.set(0); };

  const base =
    variant === "light"
      ? "bg-white border border-slate-200/80 shadow-[0_10px_40px_-15px_rgba(15,23,42,0.15)] hover:shadow-[0_20px_60px_-15px_rgba(19,153,240,0.35)] hover:border-[#1399F0]/40 rounded-[20px]"
      : "glass-card";

  return (
    <motion.div
      ref={ref}
      data-cursor-card
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className={`tilt-card group/tilt relative overflow-hidden ${base} ${padded ? "p-6" : ""} ${className}`}
    >
      <motion.div style={{ background: bg }} className="pointer-events-none absolute inset-0 rounded-[20px]" />
      <div className="relative z-10" style={{ transform: "translateZ(20px)" }}>{children}</div>
    </motion.div>
  );
}

/* ── Data ── */
const services = [
  { icon: Smartphone, title: "Troca de Tela", desc: "Displays de alta qualidade com precisão milimétrica.", img: svcTela },
  { icon: Sparkles,   title: "Troca de Vidro", desc: "Restauramos o visual sem trocar o display inteiro.", img: svcVidro },
  { icon: Battery,    title: "Troca de Bateria", desc: "Baterias premium sem alertas de peça desconhecida.", img: svcBateria },
  { icon: Cable,      title: "Troca de Conector", desc: "Recuperação de carga e transferência de dados.", img: svcConector },
  { icon: Cpu,        title: "Reparo em Placa", desc: "Microssoldagem realizada sob microscópio.", img: svcPlaca },
  { icon: Wrench,     title: "Atualização de Software", desc: "Diagnóstico e otimização completos do sistema.", img: svcSoftware },
  { icon: Award,      title: "Especialista Apple", desc: "Domínio total do ecossistema iOS e iPhone.", img: svcApple },
  { icon: Battery,    title: "Bateria sem alerta", desc: "Troca sem mensagem de peça desconhecida.", img: svcBateria },
  { icon: Smartphone, title: "Tela sem alerta", desc: "Substituição de tela sem mensagem de peça desconhecida.", img: svcTela },
  { icon: ScanFace,   title: "Reparo Face ID", desc: "Recuperação do reconhecimento facial.", img: svcFaceid },
  { icon: Bluetooth,  title: "Falha Bluetooth", desc: "Diagnóstico e reparo de módulo BT.", img: svcBluetooth },
  { icon: Wifi,       title: "Falha Wi-Fi", desc: "Correção de módulos e antenas de conectividade.", img: svcWifi },
  { icon: Signal,     title: "Sem sinal de Chip", desc: "Reparo em módulo de rede e antena.", img: svcSinal },
  { icon: Camera,     title: "Troca de Câmera", desc: "Substituição de câmeras frontal e traseira.", img: svcCamera },
  { icon: Volume2,    title: "Alto-falante e Auricular", desc: "Reparo de som, chamadas e mídia.", img: svcAltofalante },
];

const differentials = [
  { icon: ShieldCheck,     title: "Garantia de 6 meses",     desc: "Toda a tranquilidade em cada reparo." },
  { icon: Zap,             title: "Atendimento rápido",       desc: "Fluxo otimizado, sem enrolação." },
  { icon: Award,           title: "Peças Premium",            desc: "Alta qualidade, testadas antes da instalação." },
  { icon: Sparkles,        title: "Especialistas Apple",      desc: "Foco absoluto no ecossistema Apple." },
  { icon: Check,           title: "Orçamento sem compromisso",desc: "Avaliamos e você decide sem pressão." },
  { icon: Truck,           title: "Delivery para retirada",   desc: "Comodidade do início ao fim." },
  { icon: Microscope,      title: "Equipamentos profissionais", desc: "Bancada equipada para microssoldagem." },
  { icon: Clock,           title: "Reparos no mesmo dia",     desc: "Serviços expressos disponíveis." },
];

const accessories = [
  { icon: Smartphone,      title: "Capinhas",              img: accCapinhas },
  { icon: Sparkles,        title: "Películas",             img: accPeliculas },
  { icon: BatteryCharging, title: "Carregadores",          img: accCarregador },
  { icon: Cable,           title: "Cabos USB",             img: accCabos },
  { icon: Headphones,      title: "Fones",                 img: accFones },
  { icon: Volume2,         title: "Caixas de Som",         img: accCaixas },
  { icon: Watch,           title: "Smartwatch",            img: accSmartwatch },
  { icon: Package,         title: "Power Bank",            img: accPowerbank },
  { icon: CreditCard,      title: "Chip",                  img: accChip },
  { icon: Smartphone,      title: "Venda de Smartphones",  img: accSmartphones },
];

const marqueeItems = [
  "Garantia de 6 meses", "Especialistas Apple", "Atendimento Rápido", "Peças Premium",
  "Orçamento sem compromisso", "Reparo no mesmo dia", "Delivery para retirada",
  "Técnicos especializados", "Equipamentos Profissionais", "Atendimento Humanizado",
  "Qualidade Garantida", "Mais segurança para seu aparelho",
];

/* ── Sections ── */

function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-[#050608]/60 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <img src={logoImg} alt="Tiago Smart" className="h-14 w-auto object-contain drop-shadow-[0_0_18px_rgba(19,153,240,0.5)]" />
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm text-white/70">
          <a href="#servicos" className="hover:text-white transition">Serviços</a>
          <a href="#diferenciais" className="hover:text-white transition">Diferenciais</a>
          <a href="#acessorios" className="hover:text-white transition">Acessórios</a>
          <a href="#contato" className="hover:text-white transition">Contato</a>
        </div>
        <button type="button" onClick={() => openQuote()}
          className="btn-primary group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1399F0] text-white text-sm font-medium hover:bg-[#1399F0]/90 transition brand-glow">
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">Falar no WhatsApp</span>
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const mx = useMotionValue(0), my = useMotionValue(0);
  const tx = useSpring(mx, { stiffness: 60, damping: 20 });
  const ty = useSpring(my, { stiffness: 60, damping: 20 });
  useEffect(() => {
    const h = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 20);
      my.set((e.clientY / window.innerHeight - 0.5) * 20);
    };
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, [mx, my]);

  return (
    <section ref={ref} id="top" className="relative min-h-screen w-full overflow-hidden">
      {/* Image */}
      <motion.div style={{ y, scale, x: tx }} className="absolute inset-0">
        <motion.img
          src={heroImg}
          alt="Bancada de assistência técnica com microscópio e smartphone em manutenção"
          width={1920} height={1280}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ y: ty }}
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050608]/70 via-[#050608]/50 to-[#050608]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050608] via-transparent to-[#050608]/60" />
      <div className="absolute inset-0 soft-noise opacity-40 mix-blend-overlay" />

      {/* Ambient orbs */}
      <div className="absolute -left-40 top-1/3 w-[500px] h-[500px] rounded-full bg-[#1399F0]/20 blur-[120px] animate-float-y" />
      <div className="absolute -right-40 bottom-0 w-[600px] h-[600px] rounded-full bg-[#1399F0]/10 blur-[140px]" />

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-32 min-h-screen flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card w-fit mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1399F0] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1399F0]" />
          </span>
          <span className="text-xs text-white/80 tracking-widest uppercase">Assistência Técnica Premium</span>
        </motion.div>

        <motion.h1
          initial="hidden" animate="show" variants={{
            hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 1.6 } }
          }}
          className="font-display leading-[0.95] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight max-w-6xl"
        >
          {["Assistência", "Técnica", "& Acessórios"].map((w, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { y: 80, opacity: 0, filter: "blur(20px)" },
                show:   { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }
              }}
              className={`block ${i === 2 ? "brand-gradient-text" : "text-white"}`}
            >
              {w}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 0.8 }}
          className="mt-8 text-lg md:text-xl text-white/80 max-w-xl font-light"
        >
          Especialistas em manutenção de smartphones e venda de acessórios de alta qualidade.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4, duration: 0.8 }}
          className="mt-3 text-sm md:text-base text-white/50 max-w-xl"
        >
          Seu smartphone merece um serviço profissional, rápido e com garantia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.6, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <button type="button" onClick={() => openQuote()}
            className="btn-primary group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#1399F0] text-white font-medium brand-glow hover:scale-[1.02] transition-transform">
            <span className="relative z-10">Solicitar Orçamento</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition" />
          </button>
          <a href="#servicos"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white/90 hover:bg-white/5 hover:border-white/40 transition backdrop-blur-md">
            <span>Ver Serviços</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </a>
        </motion.div>
      </motion.div>

    </section>
  );
}

function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <section className="relative bg-[#1399F0] py-5 overflow-hidden shadow-[0_10px_40px_-15px_rgba(19,153,240,0.6)]">
      <div className="absolute inset-0 opacity-30 mix-blend-overlay soft-noise" />
      <div className="relative flex whitespace-nowrap animate-marquee">
        {items.map((it, i) => (
          <div key={i} className="flex items-center gap-3 px-8 text-white text-sm font-medium">
            <Check className="w-4 h-4 text-white" />
            <span className="tracking-wide">{it}</span>
            <span className="text-white/50 pl-4">◆</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionTitle({
  eyebrow, title, subtitle, theme = "dark",
}: { eyebrow: string; title: React.ReactNode; subtitle?: string; theme?: "dark" | "light" }) {
  const titleColor = theme === "light" ? "text-slate-900" : "text-white";
  const subColor = theme === "light" ? "text-slate-600" : "text-white/60";
  return (
    <div className="max-w-3xl">
      <Reveal>
        <span className="inline-block text-xs tracking-[0.4em] text-[#1399F0] uppercase mb-4 font-semibold">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className={`font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1] tracking-tight ${titleColor}`}>
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.2}>
          <p className={`mt-6 text-lg max-w-2xl ${subColor}`}>{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}

/* Decorative gradient blobs used in light sections */
function LightAmbient() {
  return (
    <>
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#1399F0]/8 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#1399F0]/6 blur-[100px] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1399F0]/30 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1399F0]/30 to-transparent pointer-events-none" />
    </>
  );
}

function Services() {
  return (
    <section id="servicos" className="relative py-32 px-6 bg-[#f7f9fc] text-slate-900 overflow-hidden">
      <LightAmbient />
      {/* Subtle grid lines */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: "linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)", backgroundSize: "80px 80px" }} />
      <div className="relative max-w-7xl mx-auto">
        <SectionTitle
          theme="light"
          eyebrow="Assistência Técnica"
          title={<>Especialistas em cada <span className="brand-gradient-text">detalhe</span> do seu aparelho.</>}
          subtitle="Diagnóstico preciso, peças de alta qualidade e execução com padrão de bancada profissional."
        />
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <TiltCard variant="light" padded={false} className="h-full flex flex-col">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/tilt:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/10 to-transparent" />
                  <div className="absolute top-3 right-3 text-[10px] text-slate-500 font-mono bg-white/80 backdrop-blur px-2 py-1 rounded-full">0{(i + 1).toString().padStart(2, "0")}</div>
                  <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-gradient-to-br from-[#1399F0] to-[#0b6cae] flex items-center justify-center shadow-lg">
                    <s.icon className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-xl font-semibold text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1">{s.desc}</p>
                  <button type="button" onClick={() => openQuote(s.title, "service")}
                    className="btn-primary mt-5 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#1399F0] to-[#0b6cae] shadow-[0_10px_30px_-10px_rgba(19,153,240,0.7)] hover:shadow-[0_14px_40px_-10px_rgba(19,153,240,0.9)] hover:-translate-y-0.5 transition-all duration-300 group/link">
                    <span className="relative z-10">Solicitar Orçamento</span>
                    <ArrowRight className="relative z-10 w-3.5 h-3.5 group-hover/link:translate-x-1 transition" />
                  </button>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Differentials() {
  return (
    <section id="diferenciais" className="relative py-32 px-6 overflow-hidden bg-[#050608]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-[#1399F0]/8 blur-[120px]" />
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#1399F0]/20 to-transparent" />
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#1399F0]/20 to-transparent" />
      <div className="relative max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Nossos Diferenciais"
          title={<>Confiança construída em cada <span className="brand-gradient-text">reparo</span>.</>}
          subtitle="Combinamos tecnologia de ponta e atendimento humanizado para entregar uma experiência acima da média."
        />
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {differentials.map((d, i) => (
            <Reveal key={d.title} delay={(i % 4) * 0.06}>
              <TiltCard className="h-full text-center">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1399F0]/25 to-transparent border border-[#1399F0]/30 flex items-center justify-center mb-5 brand-glow">
                  <d.icon className="w-7 h-7 text-[#1399F0]" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">{d.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{d.desc}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Accessories() {
  return (
    <section id="acessorios" className="relative py-32 px-6 bg-white text-slate-900 overflow-hidden">
      <LightAmbient />
      <div className="relative max-w-7xl mx-auto">
        <SectionTitle
          theme="light"
          eyebrow="Acessórios"
          title={<>Tudo para proteger seu <span className="brand-gradient-text">smartphone</span>.</>}
          subtitle="Uma seleção curada de acessórios premium para complementar o seu dispositivo."
        />
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {accessories.map((a, i) => (
            <Reveal key={a.title} delay={(i % 5) * 0.05}>
              <TiltCard variant="light" padded={false} className="h-full flex flex-col">
                <div className="relative h-36 overflow-hidden bg-slate-950">
                  <img
                    src={a.img}
                    alt={a.title}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/tilt:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent" />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <a.icon className="w-4 h-4 text-[#1399F0]" />
                    <h3 className="font-display text-base font-semibold text-slate-900">{a.title}</h3>
                  </div>
                  <button type="button" onClick={() => openQuote(a.title, "accessory")}
                    className="btn-primary mt-auto inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-[#1399F0] to-[#0b6cae] shadow-[0_8px_24px_-10px_rgba(19,153,240,0.7)] hover:shadow-[0_12px_30px_-10px_rgba(19,153,240,0.9)] hover:-translate-y-0.5 transition-all duration-300">
                    <span className="relative z-10">Pedir Agora</span>
                    <ArrowRight className="relative z-10 w-3 h-3" />
                  </button>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative py-40 px-6 overflow-hidden bg-gradient-to-br from-[#050608] via-[#062038] to-[#1399F0]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(19,153,240,0.4),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(0,0,0,0.5),transparent_60%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full bg-[#1399F0]/30 blur-[140px]" />
      <div className="absolute inset-0 soft-noise opacity-30 mix-blend-overlay" />
      {/* Tech lines */}
      <div className="absolute top-10 left-10 w-32 h-px bg-gradient-to-r from-[#1399F0] to-transparent" />
      <div className="absolute bottom-10 right-10 w-32 h-px bg-gradient-to-l from-[#1399F0] to-transparent" />

      <div className="relative max-w-5xl mx-auto text-center">
        <Reveal>
          <span className="text-xs tracking-[0.4em] text-[#4bb6ff] uppercase font-semibold">Fale agora</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight text-white">
            Seu celular merece um <span className="brand-gradient-text">atendimento profissional</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
            Solicite agora seu orçamento sem compromisso e tenha seu aparelho reparado por especialistas.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <button type="button" onClick={() => openQuote()}
            className="btn-primary group mt-12 inline-flex items-center gap-4 px-10 py-6 rounded-full bg-white text-[#0b6cae] text-lg font-semibold shadow-[0_20px_60px_-10px_rgba(255,255,255,0.4)] hover:scale-[1.03] transition-transform">
            <MessageCircle className="w-6 h-6" />
            <span>Falar no WhatsApp</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}


function Footer() {
  return (
    <footer id="contato" className="relative border-t border-white/5 bg-[#030405] pt-24 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-6">
            <img src={logoImg} alt="Tiago Smart" className="h-16 w-auto object-contain drop-shadow-[0_0_18px_rgba(19,153,240,0.5)]" />
          </div>
          <p className="text-sm text-white/50 leading-relaxed">
            Assistência técnica especializada em smartphones e venda de acessórios premium em Campinas — SP.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-white/40 mb-5">Endereço</h4>
          <div className="flex items-start gap-3 text-sm text-white/70">
            <MapPin className="w-4 h-4 mt-0.5 text-[#1399F0] shrink-0" />
            <div>
              Rua Jerônimo Mendonça, 203<br />
              Jardim Campo Belo<br />
              Campinas - SP<br />
              <span className="text-white/40">CEP 13053-151</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-white/40 mb-5">Contato</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white transition">
                <Phone className="w-4 h-4 text-[#1399F0]" /> (19) 99114-6096
              </a>
            </li>
            <li>
              <a href={`mailto:suporte@tiagosmart.com?subject=${encodeURIComponent("Contato pelo site - Tiago Smart")}&body=${encodeURIComponent("Olá, gostaria de mais informações.\n\nNome:\nTelefone:\nMensagem:\n")}`} className="flex items-center gap-3 hover:text-white transition">
                <Mail className="w-4 h-4 text-[#1399F0]" /> suporte@tiagosmart.com
              </a>
            </li>
            <li>
              <a href="https://instagram.com/tiago.smarttec" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white transition">
                <Instagram className="w-4 h-4 text-[#1399F0]" /> @tiago.smarttec
              </a>
            </li>
            <li>
              <a href="https://tiktok.com/@tiago.smarttec" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white transition">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4 text-[#1399F0]"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.94a8.16 8.16 0 0 0 4.77 1.52V7a4.85 4.85 0 0 1-1.84-.31z"/></svg> @tiago.smarttec
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-white/40 mb-5">Funcionamento</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li className="flex justify-between border-b border-white/5 pb-2"><span>Segunda a Sexta</span><span className="text-white/90">09h — 19h</span></li>
            <li className="flex justify-between border-b border-white/5 pb-2"><span>Sábado</span><span className="text-white/90">09h — 18h</span></li>
            <li className="flex justify-between"><span>Domingo</span><span className="text-white/90">09h — 13h</span></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/30">
        <span>© {new Date().getFullYear()} Tiago Smart. Todos os direitos reservados.</span>
        <span className="tracking-widest uppercase">Assistência Técnica Premium — Campinas / SP</span>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <button type="button" onClick={() => openQuote()}
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-40 group">
      <span className="absolute inset-0 rounded-full animate-pulse-ring" />
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#1399F0] text-white brand-glow group-hover:scale-110 transition-transform">
        <MessageCircle className="w-6 h-6" />
      </span>
    </button>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.button
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 20, pointerEvents: show ? "auto" : "none" }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Voltar ao topo"
      className="fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full glass-card flex items-center justify-center text-white hover:border-[#1399F0]/60 transition"
    >
      <ArrowUp className="w-4 h-4" />
    </motion.button>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const w = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const width = useTransform(w, [0, 1], ["0%", "100%"]);
  return (
    <motion.div style={{ width }} className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[#1399F0] to-[#4bb6ff] z-50" />
  );
}

/* ── Page ── */
function LandingPage() {
  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("ts_intro_seen")) {
      document.body.style.overflow = "auto";
      return;
    }
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => (document.body.style.overflow = "auto"), 1750);
    return () => { clearTimeout(t); document.body.style.overflow = "auto"; };
  }, []);

  const introSeen = typeof window !== "undefined" && !!sessionStorage.getItem("ts_intro_seen");

  return (
    <>
      <Preloader />

      <motion.div
        initial={introSeen ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: introSeen ? 0 : 1.75, ease: [0.16, 1, 0.3, 1] }}
      >
        <MouseGlow />
        <ScrollProgress />
        <Nav />
        <main className="relative">
          <Hero />
          <Marquee />
          <Services />
          <Differentials />
          <Accessories />
          <FinalCTA />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <BackToTop />
        <QuoteModal />
      </motion.div>
    </>
  );
}

