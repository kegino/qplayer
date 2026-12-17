export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    "q": "O que é o QPlayer e como funciona na TV?",
    "a": "O QPlayer é um reprodutor IPTV leve pensado para abrir listas com rapidez em Smart TVs, TV Box e celulares. Você instala o app no seu aparelho, insere os dados enviados no WhatsApp e acessa canais ao vivo, filmes e séries em minutos."
  },
  {
    "q": "Como testar o QPlayer grátis por 4 horas?",
    "a": "Basta chamar nossa equipe no WhatsApp e pedir o acesso de teste de 4 horas. Não pedimos cartão de crédito e você testa a velocidade de abertura dos canais e filmes diretamente no seu aparelho."
  },
  {
    "q": "Quais aparelhos rodam o QPlayer sem travar?",
    "a": "Funciona em Smart TVs Samsung (Tizen), LG (webOS), Android TV, Google TV, TV Box, Fire TV Stick, celulares Android/iOS e computadores. O player suporta listas M3U, Xtream, HLS, MPEGTS e codec H265."
  },
  {
    "q": "Qual a velocidade de internet ideal para 4K no QPlayer?",
    "a": "Para canais em HD recomendamos 15 Mbps estáveis; para Full HD e 4K H265, 30 Mbps ou mais. Sempre que possível, prefira cabo de rede ou Wi-Fi 5 GHz."
  },
  {
    "q": "Como funciona a assinatura e a liberação do acesso?",
    "a": "Após escolher seu plano, o pagamento é feito via PIX ou pelos meios disponíveis no checkout/WhatsApp e as credenciais são enviadas em poucos minutos com guia de configuração no QPlayer."
  },
  {
    "q": "O suporte ajuda a configurar o QPlayer passo a passo?",
    "a": "Sim. Nossa equipe atende diariamente pelo WhatsApp para orientar desde o download do aplicativo até o ajuste de DNS, EPG e organização de favoritos."
  }
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  ...[
  {
    "q": "Posso usar o QPlayer em mais de uma tela?",
    "a": "Os planos já incluem 2 telas simultâneas para assistir em dois aparelhos ao mesmo tempo."
  },
  {
    "q": "Como renovar minha assinatura no QPlayer?",
    "a": "Antes do vencimento, basta chamar no WhatsApp. A renovação mantém o mesmo usuário, favoritos e categorias já organizadas no app."
  }
]
];
