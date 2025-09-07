import { Layout } from "@/components/layout/Layout";
import CheckoutEmbed from "../CheckoutEmbed";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Crown,
  Check,
  Star,
  Shield,
  Smartphone,
  Tv,
  CreditCard,
  ExternalLink,
  Zap,
  Users,
  Download,
  Play,
  Loader2,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContextReal";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { StripeService } from "@/lib/stripe";

export default function Pricing() {
  const { user, checkAuth } = useAuth();
  const navigate = useNavigate();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<
    "monthly" | "yearly" | "family" | null
  >(null);

  const plans = [
    {
      id: "monthly",
      name: "Mensal",
      price: 19.9,
      period: "mês",
      description: "Acesso completo por 30 dias",
      popular: false,
      features: [
        "Catálogo completo sem limites",
        "Qualidade 4K e HDR",
        "Sem anúncios",
        "2 telas simultâneas",
        "Suporte via chat",
        "Acesso a lançamentos exclusivos",
      ],
    },
    {
      id: "yearly",
      name: "Anual",
      price: 199.0,
      originalPrice: 238.8,
      period: "ano",
      description: "Melhor custo-benefício",
      popular: true,
      savings: "Economize R$ 39,80 (16%)",
      features: [
        "Catálogo completo sem limites",
        "Qualidade 4K e HDR",
        "Sem anúncios",
        "4 telas simultâneas",
        "Download para assistir offline",
        "Suporte prioritário",
        "Acesso antecipado a novos lançamentos",
        "Primeiro mês incluído",
      ],
    },
  ];

  if (selectedPlan) {
    const price =
      selectedPlan === "yearly"
        ? 199.0
        : selectedPlan === "family"
          ? 49.9
          : 19.9;
    const desc = `XNEMA - Assinatura ${selectedPlan === "yearly" ? "Anual" : selectedPlan === "family" ? "Família" : "Mensal"}`;
    return (
      <Layout>
        <div className="min-h-screen py-16 bg-gradient-to-br from-black via-[#0b0b0b] to-[#111]">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="flex items-center justify-between mb-6">
              <Button
                onClick={() => setSelectedPlan(null)}
                className="bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700"
              >
                ← Voltar aos Planos
              </Button>
              <div className="text-sm text-neutral-400">
                Plano selecionado:{" "}
                <span className="text-white font-semibold">
                  {selectedPlan === "yearly"
                    ? "Anual"
                    : selectedPlan === "family"
                      ? "Família"
                      : "Mensal"}
                </span>
              </div>
            </div>
            <div className="mb-6 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                Finalizar Assinatura
              </h2>
              <p className="text-neutral-400">
                {desc} •{" "}
                {price.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </p>
            </div>
            <CheckoutEmbed
              plan={{ type: selectedPlan, price, description: desc }}
              apiBase=""
              onBack={() => setSelectedPlan(null)}
            />
          </div>
        </div>
      </Layout>
    );
  }

  const features = [
    {
      icon: Play,
      title: "Conteúdo Exclusivo",
      description: "Séries e filmes produzidos especialmente para XNEMA",
    },
    {
      icon: Star,
      title: "Qualidade Premium",
      description: "Streaming em 4K com áudio surround e HDR",
    },
    {
      icon: Smartphone,
      title: "Multiplataforma",
      description: "Assista em TV, celular, tablet ou computador",
    },
    {
      icon: Shield,
      title: "Sem Compromisso",
      description: "Cancele quando quiser, sem taxa de cancelamento",
    },
  ];

  const handleSubscribe = async (planId: string) => {
    // Reconhecer login automaticamente se já houver token
    if (!user) {
      const token = localStorage.getItem("xnema_token");
      if (token) {
        await checkAuth();
        const cached = localStorage.getItem("xnema_user");
        if (cached) {
          setSelectedPlan(planId as "monthly" | "yearly" | "family");
          return;
        }
      }
      navigate("/login/subscriber");
      return;
    }

    if (user.subscriptionStatus === "ativo") {
      navigate("/subscriber-dashboard");
      return;
    }

    setSelectedPlan(planId as "monthly" | "yearly" | "family");
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  return (
    <Layout>
      <div className="min-h-screen py-16 bg-gradient-to-br from-[#0b0b0f] via-[#12121b] to-[#1a1a25]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-10">
            <Badge className="bg-cinexnema-accent text-black mb-4 px-4 py-2">
              🎬 Streaming Premium
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-cinexnema-accent to-cinexnema-highlight bg-clip-text text-transparent">
              Assinatura Premium
            </h1>
            <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
              Acesso ilimitado ao melhor do entretenimento brasileiro em 4K, sem
              anúncios e com suporte premium.
            </p>
          </div>

          <div className="bg-neutral-900/90 border border-neutral-800 ring-1 ring-neutral-700 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.45)] p-8 md:p-12 text-center">
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border border-cinexnema-accent/60 text-cinexnema-highlight">
                🔥 MAIS POPULAR • Melhor custo-benefício
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Oferta Premium XNEMA
            </h2>
            <p className="text-neutral-300 mb-8">
              Catálogo completo, 4K/HDR, sem anúncios, até 4 telas, downloads e
              estreias antecipadas.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="p-4 rounded-2xl border border-neutral-800 bg-neutral-900/70 text-left">
                <div className="text-neutral-400 text-sm mb-1">
                  Plano Mensal
                </div>
                <div className="text-4xl font-extrabold text-white mb-2">
                  R$ 19,90{" "}
                  <span className="text-base text-neutral-400 font-medium">
                    /mês
                  </span>
                </div>
                <ul className="space-y-2 mb-4">
                  {[
                    "Catálogo completo sem limites",
                    "Qualidade 4K e HDR",
                    "Sem anúncios",
                    "2 telas simultâneas",
                    "Suporte via chat",
                    "Acesso a lançamentos exclusivos",
                  ].map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2 text-sm text-neutral-300"
                    >
                      <Check className="w-4 h-4 text-green-500" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleSubscribe("monthly")}
                  className="w-full bg-neutral-800/80 hover:bg-neutral-700/80 text-white border border-cinexnema-accent/50 rounded-full text-lg font-semibold py-4 transition-all hover:-translate-y-0.5 shadow-[0_0_24px_rgba(255,156,26,0.25)] hover:shadow-[0_0_36px_rgba(255,156,26,0.45)]"
                >
                  Assinar Mensal
                </Button>
              </div>
              <div className="relative p-5 md:p-6 rounded-3xl border border-cinexnema-accent/60 ring-8 ring-cinexnema-accent/40 bg-neutral-900/70 backdrop-blur-xl shadow-[0_0_60px_rgba(255,140,0,0.45)] md:scale-110 text-left overflow-hidden">
                <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 bg-gradient-to-br from-cinexnema-accent to-cinexnema-highlight opacity-20 blur-3xl rounded-full"></div>
                <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 bg-gradient-to-tr from-cinexnema-highlight to-cinexnema-accent opacity-20 blur-3xl rounded-full"></div>
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <div className="absolute -inset-y-40 -left-1/2 w-1/2 rotate-12 bg-gradient-to-b from-white/10 via-white/5 to-transparent animate-[sheen_3s_ease-in-out_infinite]"></div>
                </div>
                <div className="relative">
                  <div className="text-neutral-400 text-sm mb-1">
                    Plano Anual
                  </div>
                  <div className="text-5xl font-extrabold text-white mb-2 tracking-tight">
                    R$ 199,00{" "}
                    <span className="text-base text-neutral-400 font-medium">
                      /ano
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-2 text-xs text-green-400 mb-4 bg-green-500/10 px-3 py-1 rounded-full">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                    Economize 16% • 7 dias grátis
                  </div>
                  <ul className="space-y-2 mb-6">
                    {[
                      "Tudo do plano Mensal",
                      "Até 5 telas vinculadas (um único login)",
                      "Download para assistir offline",
                      "Suporte prioritário",
                      "Acesso antecipado a novos lançamentos",
                      "Primeiro mês incluído",
                    ].map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm text-neutral-300"
                      >
                        <Check className="w-4 h-4 text-green-500" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => handleSubscribe("yearly")}
                    className="relative w-full bg-neutral-900/80 hover:bg-neutral-800/80 text-white border border-cinexnema-accent/60 rounded-full text-lg font-semibold py-4 transition-all hover:-translate-y-0.5 shadow-[0_0_28px_rgba(255,156,26,0.35)] hover:shadow-[0_0_48px_rgba(255,156,26,0.55)]"
                  >
                    <span className="relative z-10">Assinar Anual 🔥</span>
                    <span className="pointer-events-none absolute inset-0 rounded-full bg-white/20 mix-blend-overlay opacity-0 hover:opacity-100 transition-opacity"></span>
                  </Button>
                </div>
              </div>
              <div className="p-4 rounded-2xl border border-neutral-800 bg-neutral-900/70 text-left">
                <div className="text-neutral-400 text-sm mb-1">
                  Plano Família
                </div>
                <div className="text-4xl font-extrabold text-white mb-2">
                  R$ 49,90{" "}
                  <span className="text-base text-neutral-400 font-medium">
                    /mês
                  </span>
                </div>
                <div className="text-xs text-neutral-300 mb-3">
                  Até 5 contas • 5 dispositivos
                </div>
                <ul className="space-y-2 mb-4">
                  {[
                    "Até 5 contas vinculadas",
                    "5 dispositivos simultâneos",
                    "Perfis para família",
                    "Controle parental básico",
                    "Sem anúncios • Qualidade 4K/HDR",
                  ].map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2 text-sm text-neutral-300"
                    >
                      <Check className="w-4 h-4 text-green-500" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleSubscribe("family")}
                  className="w-full bg-neutral-800/80 hover:bg-neutral-700/80 text-white border border-cinexnema-accent/50 rounded-full text-lg font-semibold py-4 transition-all hover:-translate-y-0.5 shadow-[0_0_24px_rgba(255,156,26,0.25)] hover:shadow-[0_0_36px_rgba(255,156,26,0.45)]"
                >
                  Assinar Família
                </Button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 text-left max-w-3xl mx-auto mb-6">
              {[
                "Catálogo completo sem limites",
                "Qualidade 4K e HDR",
                "Sem anúncios",
                "Até 4 telas simultâneas",
                "Download offline",
                "Suporte prioritário",
              ].map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-2 text-neutral-300"
                >
                  <Check className="w-5 h-5 text-green-500" />
                  <span className="text-sm">{f}</span>
                </div>
              ))}
            </div>

            <div className="text-sm text-neutral-400">
              Pagamento seguro via Mercado Pago • Cancele quando quiser •
              Suporte 24/7
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
