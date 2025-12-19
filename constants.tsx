import { Product, TeamMember, TimelineEvent, ValueItem } from './types';
import { Shield, Award, Lightbulb, Users, Leaf, Zap } from 'lucide-react';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Moletom Berná Essentials",
    category: "Masculino",
    price: 149.90,
    originalPrice: 199.90,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
    badges: [{ text: "Destaque", color: "bg-red-600" }]
  },
  {
    id: 2,
    name: "Camiseta Berná Urban",
    category: "Feminino",
    price: 79.90,
    originalPrice: 99.90,
    image: "https://images.unsplash.com/photo-1503341455253-b2e72333dbdb?auto=format&fit=crop&w=800&q=80",
    badges: [{ text: "Promoção", color: "bg-orange-500" }]
  },
  {
    id: 3,
    name: "Boné Berná Street",
    category: "Acessórios",
    price: 89.90,
    originalPrice: 119.90,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
    badges: [{ text: "Novo", color: "bg-red-600" }]
  },
  {
    id: 4,
    name: "Jaqueta Berná Bomber",
    category: "Unissex",
    price: 299.90,
    originalPrice: 399.90,
    image: "https://images.unsplash.com/photo-1551028919-ac66c5f8b955?auto=format&fit=crop&w=800&q=80",
    badges: [{ text: "Limitado", color: "bg-red-700" }]
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 1,
    name: "Carlos Mendes",
    role: "CEO & Fundador",
    description: "Visionário por trás da Berná, com 10 anos de experiência em moda.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Ana Silva",
    role: "Designer Chefe",
    description: "Responsável pela criação de todas as nossas coleções.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Pedro Santos",
    role: "Diretor de Marketing",
    description: "Especialista em marketing digital e responsável por conectar nossa marca.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Julia Costa",
    role: "Gerente de Produção",
    description: "Garante a qualidade e sustentabilidade de todos os processos.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80"
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: "2020",
    title: "Fundação da Berná",
    description: "Início do projeto com a primeira coleção de 10 peças básicas, vendidas entre amigos e família.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80"
  },
  {
    year: "2021",
    title: "Primeira Loja Online",
    description: "Lançamento do e-commerce e expansão para todo o Brasil com mais de 50 produtos diferentes.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&w=800&q=80"
  },
  {
    year: "2022",
    title: "Parcerias Estratégicas",
    description: "Colaborações com influencers e artistas urbanos, ampliando nossa presença nas redes sociais.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80"
  },
  {
    year: "2023",
    title: "Loja Física",
    description: "Abertura da primeira loja física em São Paulo, criando um ponto de encontro para a comunidade.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80"
  },
  {
    year: "2024",
    title: "Expansão Nacional",
    description: "Chegada a mais de 50 mil clientes e início dos planos de expansão para outros países.",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80"
  }
];

export const VALUES: ValueItem[] = [
  {
    icon: Shield,
    title: "Autenticidade",
    description: "Criamos peças que refletem a verdadeira essência da cultura urbana brasileira.",
    color: "text-red-600 bg-red-50"
  },
  {
    icon: Award,
    title: "Qualidade",
    description: "Utilizamos apenas materiais premium e processos rigorosos para garantir durabilidade.",
    color: "text-blue-600 bg-blue-50"
  },
  {
    icon: Lightbulb,
    title: "Criatividade",
    description: "Inovamos constantemente com designs únicos que combinam tendências globais.",
    color: "text-green-600 bg-green-50"
  },
  {
    icon: Users,
    title: "Comunidade",
    description: "Construímos uma comunidade forte de pessoas que compartilham os mesmos valores.",
    color: "text-purple-600 bg-purple-50"
  },
  {
    icon: Leaf,
    title: "Sustentabilidade",
    description: "Nos comprometemos com práticas sustentáveis em toda nossa cadeia de produção.",
    color: "text-emerald-600 bg-emerald-50"
  },
  {
    icon: Zap,
    title: "Inovação",
    description: "Estamos sempre à frente das tendências, criando o futuro do streetwear.",
    color: "text-orange-600 bg-orange-50"
  }
];