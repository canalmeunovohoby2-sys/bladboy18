import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, ArrowRight } from "lucide-react";

const PHONE = "5519991146096";

export type QuoteKind = "service" | "accessory" | "general";
type QuotePayload = { label?: string; kind?: QuoteKind };

export function openQuote(label?: string, kind: QuoteKind = "general") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<QuotePayload>("openQuoteModal", { detail: { label, kind } }));
}

function buildMessage(name: string, label?: string, kind: QuoteKind = "general") {
  const cleanName = name.trim();
  if (kind === "accessory" && label) {
    return `Olá!\n\nMeu nome é ${cleanName}.\n\nTenho interesse em comprar:\n\n${label}.\n\nPoderia me informar os modelos disponíveis?\n\nObrigado!`;
  }
  if (kind === "service" && label) {
    return `Olá!\n\nMeu nome é ${cleanName}.\n\nGostaria de solicitar um orçamento para:\n\n${label}.\n\nPoderia me passar mais informações?\n\nObrigado!`;
  }
  return `Olá!\n\nMeu nome é ${cleanName}.\n\nGostaria de solicitar um orçamento.\n\nPoderia me passar mais informações?\n\nObrigado!`;
}

export default function QuoteModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [touched, setTouched] = useState(false);
  const [payload, setPayload] = useState<QuotePayload>({});

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<QuotePayload>).detail || {};
      setPayload(detail);
      setName("");
      setTouched(false);
      setOpen(true);
    };
    window.addEventListener("openQuoteModal", handler);
    return () => window.removeEventListener("openQuoteModal", handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const valid = name.trim().length >= 2;

  const submit = () => {
    setTouched(true);
    if (!valid) return;
    const msg = buildMessage(name, payload.label, payload.kind);
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-title"
            className="relative w-full max-w-md rounded-2xl bg-gradient-to-b from-[#0a1220] to-[#050608] border border-white/10 shadow-[0_30px_80px_-20px_rgba(19,153,240,0.4)] p-7 sm:p-8"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 24, stiffness: 260 }}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar"
              className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1399F0] to-[#0b6cae] flex items-center justify-center shadow-lg shadow-[#1399F0]/30">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 id="quote-title" className="font-display text-xl font-semibold text-white leading-tight">
                  Solicite seu orçamento
                </h3>
                {payload.label && (
                  <p className="text-xs text-[#4bb6ff] mt-0.5 font-medium">{payload.label}</p>
                )}
              </div>
            </div>

            <p className="text-sm text-white/60 leading-relaxed mb-5">
              Informe seu nome para continuarmos seu atendimento pelo WhatsApp.
            </p>

            <label className="block">
              <span className="block text-xs uppercase tracking-[0.2em] text-white/50 mb-2">Qual seu nome?</span>
              <input
                type="text"
                value={name}
                autoFocus
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setTouched(true)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                placeholder="Digite seu nome"
                maxLength={80}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 outline-none focus:border-[#1399F0] focus:bg-white/10 transition"
              />
              <span
                className={`block text-xs mt-2 min-h-[1rem] transition ${
                  touched && !valid ? "text-red-400/90" : "text-transparent"
                }`}
              >
                Informe seu nome para continuar.
              </span>
            </label>

            <div className="mt-4 flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-5 py-3 rounded-full text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={submit}
                disabled={!valid}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#1399F0] to-[#0b6cae] shadow-[0_10px_30px_-10px_rgba(19,153,240,0.7)] hover:shadow-[0_14px_40px_-10px_rgba(19,153,240,0.9)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none"
              >
                <span>Continuar para o WhatsApp</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
