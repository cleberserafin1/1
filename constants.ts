import { Module, Testimonial, FaqItem } from './types';

export const COURSE_PRICE = "R$ 199,00 mês pix";
export const COURSE_OLD_PRICE = "R$ 399,00 mês";

export const MODULES: Module[] = [
  {
    id: 1,
    title: "Youtube Channel",
    lessons: ["Gratidão aos pais, pontualidade, criatividade -softskills", "Como criar um canal rentável em 6 meses?", "Canal DARK, como faturar sem aparecer", "Segredos da viralização de vídeos", "Como editar conteúdos VALIOSOS",]
  },
  {
    id: 2,
    title: "Como criar marca própria de roupas/bonés/acessórios",
    lessons: ["Postura profissional, comunicação clara -softskills","Dropshipping ou produção terceirizada?", "Abra sua LOJA VIRTUAL", "Criando ESTILO PRÓPRIO,", "Como engajar microinfluencers pra vender seu produto"]
  },
  {
    id: 3,
    title: "Vire Escritor!",
    lessons: ["Responsabilidade, pontualidade, criatividade -softskills","Escrever e vender o próprio livro", "Como criar site de venda de livros", "Livro físico impresso de baixo custo", "Escreve como autor oculto livro para empresários"]
  },
  {
    id: 4,
    title: "Fature como SOCIAL MEDIA",
    lessons: ["Como criar POSTs profissionais para instagram", "Otimização de vendas por STORIES", "Aprenda vender esse serviço para pequenas empresas e fature", "Venda serviço de tráfego pago"]
  }
  {
    id: 5,
    title: "Venda sites e landing pages",
    lessons: ["Todas empresas precisam, mas as menores não tem", "Use A.I. para programar", "Como construir um site em 5 horas", "Aprenda comprar domínio, realizar deploy, comprar hospedagem"]
  },
  {
    id: 6,
    title: "Vire um EXPERT em I.A.",
    lessons: ["Habilidade mais importante dos dias de hoje", "Domine os prompts, I.A. imagens e vídeos", "I.A. de documentos, API, robôs e automatização", "Produza e venda I.A. para pequenas empresas e fature"]
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "A. Dengo",
    role: "Empresário",
    content: "Essa formação me permitiu com 15 anos apresentar minha empresa nos EUA, e com 21 anos tive meu avião próprio!",
    avatar: "https://images.unsplash.com/photo-1769566656553-54bcad180b07?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 2,
    name: "Samuel P.",
    role: "Treinador Internacional",
    content: "Esse projeto me levou a Harvard University com 16 anos com recursos próprios, e hoje com 20 anos trabalho nos EUA",
    avatar: "https://images.unsplash.com/photo-1769566656526-ff288724de40?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwcm9maWxlLXBhZ2V8MXx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 3,
    name: "Gustavo K.",
    role: "Graduação Babson College - USA",
    content: "Tenho 19 anos e sou bolsista 100% na melhor universidade de Negócios do MUNDO.",
    avatar: "https://images.unsplash.com/photo-1769566769381-efe95255db96?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "Para quem é este curso 100% ao vivo?",
    answer: "Para adolescentes e jovens iniciantes que querem aprender do zero como criar negócios e faturar já desde cedo."
  },
  {
    question: "Qual a idade certa para aprender sobre dinheiro e negócios?",
    answer: "Temos turmas separadas de 10-13 anos/ 14-17 anos/ 18-24 anos em diferentes horários para melhor atender."
  },
  {
    question: "Quais os benefícios do curso?",
    answer: "Aprenderá criar negócios, vender produtos, inteligência fianceira, inteligência emocional, responsabilidade."
  },
  {
    question: "Terei como tirar dúvidas específicas, como se fosse um plantão de atendimento?",
    answer: "Sim! Você terá acesso semanalmente para tirar dúvidas individuais com especialistas."
  },
  {
    question: "Tem certificado?",
    answer: "Com certeza. Ao concluir 100% das aulas, você recebe um certificado oficial válido em todo o território nacional."
  },
  {
    question: "E se eu não gostar?",
    answer: "Você tem 7 dias de garantia incondicional. Se não gostar, devolvemos 100% do seu dinheiro sem perguntas."
  }
];

export const GEMINI_SYSTEM_INSTRUCTION = `
Você é o assistente virtual de vendas do curso "Business para adolescentes". 
Sua função é tirar dúvidas dos visitantes e persuadi-los educadamente a comprar o curso.

Informações do Curso:
- Nome: Business para adolescentes
- Preço: De R$ 399 por apenas R$ 199 mensais (Promoção por tempo limitado).
- Conteúdo: Do zero até montar o primeiro negócio rentável desde cedo (Vendas, social media, youtube, escrever livros, I.A., etc)
- Garantia: 7 dias incondicional.
- Certificado: Sim, incluso.
- Acesso: Vitalício às atividades gravadas
- Público: Iniciantes e Intermediários de 10-24 anos (turmas separadas por idade)

Diretrizes:
1. Responda de forma curta, amigável e entusiasmada (máximo 2-3 frases).
2. Sempre mencione os benefícios práticos do curso (aprender sobre o negócios desde cedo).
3. Se perguntarem o preço, enfatize o desconto enorme.
4. Finalize as respostas encorajando a matrícula.
5. Fale sempre em Português do Brasil.
`;