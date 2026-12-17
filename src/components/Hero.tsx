import { Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-16">
      <img
        src={heroBg}
        alt="Aplicativo QPlayer aberto numa Smart TV com a grade de canais em 4K"
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/75 via-background/55 to-background" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/60 via-transparent to-background/60" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-black/15" aria-hidden="true" />

      <div className="container-page relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-20 text-center sm:py-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-md">
          <span className="size-2 rounded-full bg-whatsapp animate-pulse" aria-hidden="true" />
          Código de teste disponível agora
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-6 leading-tight">Baixe o QPlayer, digite o código e assista</h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          O QPlayer é o aplicativo que organiza 30.000+ canais, filmes e séries na sua TV. Você instala, informa o código que enviamos e a grade abre em 4K, com planos a partir de <strong className="text-foreground">R$35</strong>.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <WhatsAppButton keyword="Teste Grátis QPlayer" label="Pedir código de 4h grátis" variant="whatsapp" size="lg" />
          <WhatsAppButton href={CHECKOUT_URL} keyword="Assinatura QPlayer" label="Quero assinar o app" variant="primary" size="lg" />
        </div>

        <div className="mt-8 flex flex-col items-center gap-2">
          <p className="text-sm text-muted-foreground">
            Instalação acompanhada pelo WhatsApp, tela por tela, no <strong className="text-foreground">QPlayer</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
