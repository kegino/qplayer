import { Check, Star } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "App com 30.000+ canais",
  "Filmes e séries no catálogo do app",
  "Imagem em 4K, Full HD e HD",
  "Código válido em 2 telas",
  "Esporte ao vivo com guia de grade",
  "Área kids com desenhos",
  "Categoria +18 com senha",
  "Áudio dublado ou legendado",
  "Reprodução H265 dentro do app",
  "Smart TV, TV Box e Fire Stick",
  "Suporte de instalação no WhatsApp",
];

export const PLANS: Plan[] = [
  { id: "mensal", name: "Mensal", price: "R$35", period: "30 dias de app liberado", keyword: "Plano Mensal QPlayer" },
  { id: "trimestral", name: "Trimestral", price: "R$100", period: "90 dias de app liberado", keyword: "Plano Trimestral QPlayer" },
  { id: "semestral", name: "Semestral", price: "R$170", period: "180 dias de app liberado", keyword: "Plano Semestral QPlayer" },
  { id: "anual", name: "Anual", price: "R$300", period: "1 ano de app liberado", keyword: "Plano Anual QPlayer", featured: true, badge: "Melhor custo do ano" },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1",
        plan.featured
          ? "bg-gradient-to-b from-primary/15 via-card to-card border-primary/40 shadow-glow"
          : "glass-card border-white/10 hover:border-white/20",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-glow">
          <Star className="size-3 fill-current" aria-hidden="true" /> {plan.badge}
        </span>
      )}
      <header className="text-center">
        <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
        <div className="mt-4 flex items-baseline justify-center gap-1">
          <span className="text-5xl font-bold tracking-tight text-foreground">{plan.price}</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{plan.period}</p>
      </header>

      <ul className="mt-6 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Ativar este período"
          variant={plan.featured ? "primary" : "whatsapp"}
        />
        <WhatsAppButton
          keyword={`Teste ${plan.name} QPlayer`}
          label="Testar com código grátis"
          variant="ghost"
          size="sm"
        />
      </div>
    </article>
  );
}
