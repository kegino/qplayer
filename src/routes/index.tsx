import { createFileRoute, Link } from "@tanstack/react-router";
import { Zap, ShieldCheck, Tv, Film, Trophy, Headphones, Sparkles, ArrowRight } from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "QPlayer — Baixe o App, Digite o Código e Assista em 4K";
const DESCRIPTION =
  "Instale o aplicativo QPlayer na sua Smart TV ou TV Box, informe o código de ativação e abra 30.000+ canais em 4K. Teste grátis de 4h antes de assinar.";

const BENEFITS = [
  { icon: Zap, title: "Instalação guiada", desc: "Você recebe o link do app e o código de ativação no WhatsApp, com foto de cada tela do processo." },
  { icon: Tv, title: "Código único de acesso", desc: "Um só código libera a grade completa no aparelho, sem digitar lista, servidor ou senha complicada." },
  { icon: Film, title: "Catálogo dentro do app", desc: "Filmes e séries organizados por categoria e ano, com busca pelo nome direto no controle remoto." },
  { icon: Trophy, title: "Guia de programação", desc: "Veja o que está passando e o que vem a seguir nos canais de esporte antes de trocar de canal." },
  { icon: ShieldCheck, title: "Troca de aparelho simples", desc: "Comprou TV nova? Reinstalamos o QPlayer e reaproveitamos seu código sem custo extra." },
  { icon: Headphones, title: "Ajuda para instalar", desc: "Se travar em alguma tela da instalação, mandamos vídeo curto mostrando exatamente onde clicar." },
];

const STEPS = [
  { n: "01", title: "Baixe o aplicativo", desc: "Na loja da sua Smart TV ou pelo link que enviamos para TV Box e Fire Stick." },
  { n: "02", title: "Digite o código", desc: "Informe o código de ativação recebido no WhatsApp e confirme com o botão OK do controle." },
  { n: "03", title: "Grade liberada", desc: "Os canais carregam na hora e você já pode favoritar os que mais assiste." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp"
        }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: "QPlayer — IPTV Premium",
            category: "Streaming IPTV",
            brand: { "@type": "Brand", name: "QPlayer" },
            description: DESCRIPTION,
            image: `${SITE_URL}/og-image.webp`,
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "BRL",
              lowPrice: "35",
              highPrice: "300",
              offerCount: PLANS.length,
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
              offers: PLANS.map((p) => ({
                "@type": "Offer",
                name: `QPlayer ${p.name}`,
                price: p.price.replace(/[^\d]/g, ""),
                priceCurrency: "BRL",
                url: `${SITE_URL}/planos`,
                availability: "https://schema.org/InStock"
        }))
        }
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Últimos artigos do blog QPlayer",
          itemListElement: POSTS.slice(0, 6).map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title
        }))
        })
        },
    ]
        }),
  component: Index
        });

function Index() {
  return (
    <>
      <Hero />

      {/* Benefits */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="O aplicativo QPlayer"
            title={<>Instalar é a parte <span className="gradient-text">mais fácil</span></>}
            description="Nada de lista M3U ou configuração técnica: app instalado, código digitado e a TV funcionando."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="glass-card rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-primary/30">
                <div className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="planos" className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Assinatura do app"
            title="Quanto tempo você quer de acesso?"
            description="Todos os períodos liberam o mesmo aplicativo completo, com 2 telas: R$35 no mensal e R$300 no anual."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => <PlanCard key={p.id} plan={p} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/planos" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              Comparar os períodos de assinatura <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Instalação passo a passo"
            title="Do download ao primeiro canal"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="relative glass-card rounded-2xl p-7">
                <span className="font-display text-4xl font-bold gradient-text">{s.n}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <div className="glass-card rounded-3xl overflow-hidden relative p-10 sm:p-16 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" aria-hidden="true" />
            <div className="relative">
              <Sparkles className="mx-auto size-8 text-accent" aria-hidden="true" />
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">
                Instale hoje e teste <span className="gradient-text">por 4h grátis</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Baixe o app, use o código de teste e confira a grade completa no seu aparelho antes de pagar qualquer valor.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton keyword="Teste Grátis QPlayer" label="Receber código de teste" variant="whatsapp" size="lg" />
                <WhatsAppButton href={CHECKOUT_URL} keyword="Assinatura QPlayer" label="Assinar o QPlayer" variant="primary" size="lg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28 border-t border-white/5">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas de instalação"
            title="Perguntas sobre o app e o código"
          />
          <div className="mt-14">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Ficou alguma tela sem entender?{" "}
              <Link to="/faq" className="text-primary hover:underline">Leia o FAQ completo</Link> ou{" "}
              <Link to="/contato" className="text-primary hover:underline">chame no WhatsApp</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
