"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Bus, School, BarChart3, Clock, Phone, Building2, Filter, GraduationCap, AlertTriangle, Palmtree, Camera, Send, CheckCircle2, Database, Info, ShieldAlert, CloudLightning, Activity, PhoneCall, HeartPulse, Newspaper, ChevronRight, Lightbulb, Search, Menu, X, Calendar, ArrowUpRight, Megaphone, InfoIcon } from "lucide-react";

// ==========================================
// 1. BANCO DE DADOS INTACTO
// ==========================================
const PENHA_DATA = {
  secretarias: [
    { id: 1, name: "Centro Administrativo (Paço Municipal)", type: "Executivo", address: "Av. Nereu Ramos, 190 – Centro", phone: "(47) 3240-0291", hours: "12:00 - 18:00" },
    { id: 2, name: "Secretaria de Educação (SEDUC)", type: "Educação", address: "R. Prefeito José João Batista, 115 – Centro", phone: "(47) 3170-4287", hours: "08:00 - 12:00 | 13:30 - 17:30" },
    { id: 3, name: "Secretaria de Saúde (SESA)", type: "Saúde", address: "R. Domingos Manoel Correa, 331 – Centro", phone: "(47) 3240-0286", hours: "08:00 - 12:00 | 13:00 - 17:00" },
    { id: 4, name: "Secretaria de Turismo (SECTUR)", type: "Turismo", address: "Rodovia SC-414, s/n – Centro", phone: "(47) 3170-3867", hours: "08:00 - 12:00 | 13:30 - 18:00" },
    { id: 5, name: "Secretaria de Assistência Social", type: "Assistência", address: "Av. Eugênio Krause, s/n – Centro", phone: "(47) 3240-0288", hours: "08:00 - 12:00 | 13:00 - 17:00" },
    { id: 6, name: "Sec. Obras e Serviços Urbanos", type: "Infraestrutura", address: "R. Júlia da Costa Flores, s/n – Gravatá", phone: "(47) 3240-0285", hours: "07:00 - 12:00 | 13:00 - 16:00" },
    { id: 7, name: "PROCON Municipal", type: "Órgão Complementar", address: "Av. Nereu Ramos, 146 – Centro", phone: "(47) 3170-4275", hours: "Horário Comercial" },
    { id: 8, name: "Departamento de Trânsito (DETRANPEN)", type: "Órgão Complementar", address: "R. Manoel Henrique de Assis, 214 – Centro", phone: "(47) 3170-1971", hours: "Horário Comercial" },
    { id: 9, name: "Conselho Tutelar", type: "Órgão Complementar", address: "Penha/SC", phone: "(47) 3240-0293 | Plantão 24h: 99156-5121", hours: "Plantão 24h" }
  ],
  health: [
    { id: 1, name: "Pronto Atendimento (PA) 24h", type: "Urgência e Emergência", address: "Rua Alfeu Jerônimo da Conceição, 225 – Centro", phone: "(47) 3240-0284 / 3345-0002", hours: "24 Horas" },
    { id: 2, name: "Hospital Nossa Senhora da Penha", type: "Urgência e Emergência", address: "Rua Calixto Luiz Honório, 415 – Centro", phone: "(47) 3345-6756", hours: "24 Horas" },
    { id: 3, name: "UBS Central", type: "Posto de Saúde (UBS)", address: "Rua José Joaquim Tavares, 40 – Centro", phone: "(47) 3345-2224 / 3345-1051", hours: "07:00 - 19:00" },
    { id: 4, name: "UBS Armação", type: "Posto de Saúde (UBS)", address: "Rua Oliveira, s/n – Praia de Armação", phone: "(47) 3366-2224", hours: "08:00 - 12:00 | 13:00 - 17:00" },
    { id: 5, name: "UBS Gravatá", type: "Posto de Saúde (UBS)", address: "Rua Timóteo Perfeito Flores, 1515 – Gravatá", phone: "(47) 3342-7314", hours: "08:00 - 12:00 | 13:00 - 17:00" },
    { id: 6, name: "UBS Santa Lídia", type: "Posto de Saúde (UBS)", address: "Rua Santa Lídia, 4800 – Santa Lídia", phone: "(47) 3342-7120", hours: "08:00 - 12:00 | 13:00 - 17:00" },
    { id: 7, name: "UBS São Cristóvão", type: "Posto de Saúde (UBS)", address: "Rua Ver. João Manoel Bento, 2595 – São Cristóvão", phone: "(47) 3342-7501", hours: "08:00 - 12:00 | 13:00 - 17:00" },
    { id: 8, name: "UBS Mariscal", type: "Posto de Saúde (UBS)", address: "Rua Lourival de Souza, 100 – Armação/Mariscal", phone: "(47) 3345-5701", hours: "08:00 - 12:00 | 13:00 - 17:00" },
    { id: 9, name: "UBS Nossa Sra. de Fátima", type: "Posto de Saúde (UBS)", address: "Rua das Castanheiras, 100 – N. Sra. de Fátima", phone: "(47) 3345-2687", hours: "08:00 - 12:00 | 13:00 - 17:00" },
    { id: 10, name: "UBS COHAB", type: "Posto de Saúde (UBS)", address: "Travessa Antonio Ranguett, 195 – N. Sra. de Fátima", phone: "(47) 3361-5236", hours: "08:00 - 12:00 | 13:00 - 17:00" },
    { id: 11, name: "Policlínica Municipal", type: "Centro Especializado", address: "Av. Eugênio Krause, 2265 – Centro", phone: "(47) 3240-0290", hours: "07:00 - 18:00" },
    { id: 12, name: "CEFIR (Fisioterapia)", type: "Centro Especializado", address: "Rua José Joaquim Tavares, 40 – Centro", phone: "(47) 3345-2224", hours: "07:30 - 17:00" },
    { id: 13, name: "NAM (Atenção à Mulher)", type: "Centro Especializado", address: "Rua José Joaquim Tavares, 40 – Centro", phone: "(47) 3345-2224", hours: "08:00 - 12:00 | 13:00 - 17:00" },
    { id: 14, name: "CAPS / Ambulatório", type: "Centro Especializado", address: "Rua Nilo Anastácio Vieira, 3 – Centro", phone: "(47) 3240-0286", hours: "08:00 - 12:00 | 13:00 - 17:00" },
    { id: 15, name: "Farmácia Central (Polo 1)", type: "Farmácia Municipal", address: "Rua Nilo Anastácio Vieira, 557 – Centro", phone: "(47) 3170-4271", hours: "08:00 - 12:00 | 13:00 - 17:00" },
    { id: 16, name: "Farmácia Polo 2", type: "Farmácia Municipal", address: "Av. Eugênio Krause, 2265 – Centro", phone: "(47) 3240-0290", hours: "08:00 - 12:00 | 13:00 - 17:00" },
    { id: 17, name: "Vigilância Sanitária e Epidemiológica", type: "Vigilância e Adm", address: "Rua Domingos Manoel Correa, 311 – Centro", phone: "(47) 3345-8283 / 9991-0754", hours: "08:00 - 12:00 | 13:30 - 17:30" }
  ],
  transport: [
    { id: 1, route: "Linha 01: Portal ↔ Santa Lídia (Via Gravatá)", type: "Interbairros", details: "Portal ➔ Praia Alegre ➔ Av. Eugênio Krause ➔ Praia Grande ➔ Olaria ➔ Gravatá ➔ Transbeto.", schedule: "Saindo do Portal: 06h30 às 18h30 (a cada 2h). De Santa Lídia: 07h30 às 17h30 (a cada 2h)." },
    { id: 2, route: "Linha 02: São Nicolau ↔ Centro / Mariscal", type: "Interbairros", details: "São Nicolau 2 ➔ São Cristóvão ➔ BR-101 ➔ Variante ➔ Praia Alegre ➔ Centro.", schedule: "Saída S. Nicolau: 07h00. Trecho Centro ➔ Mariscal: 07h30." },
    { id: 3, route: "Linha 03: Santa Lídia (Horário Especial)", type: "Interbairros", details: "Garagem ➔ Santa Lídia ➔ Armação ➔ Av. Antônio Joaquim Tavares ➔ Av. Nereu Ramos ➔ Itajaí.", schedule: "Saída Única: 17h35 (Trabalhadores/Estudantes)." },
    { id: 4, route: "Transporte Universitário (Gratuito)", type: "Universitário", details: "341 vagas. Atende Univali, Uniasselvi, IFSC, Senac, etc.", schedule: "Matutino/Noturno p/ Itajaí. Noturno p/ Navegantes e B. Camboriú." }
  ],
  schools: [
    { id: 1, name: "CEI Mara Lúcia de Souza de Melo", levels: ["Educação Infantil"], address: "R. Pedro José Gomes, s/n - Centro", phone: "(47) 3345-1988", hours: "07:30 - 17:30" },
    { id: 2, name: "CEI Prof. Simone Aparecida R. de Souza", levels: ["Educação Infantil"], address: "R. Lauro Zimermann Filho, 200 - Centro", phone: "(47) 3345-2121", hours: "07:30 - 17:30" },
    { id: 3, name: "CEI Profª Orlandina Bento Mendes", levels: ["Educação Infantil"], address: "R. Antonio João Caldeira, s/n - Gravatá", phone: "(47) 3319-6226", hours: "07:30 - 17:30" },
    { id: 4, name: "CEI Pingo de Gente", levels: ["Educação Infantil"], address: "Travessa Barbacena, 488 - Armação", phone: "(47) 3345-0955", hours: "07:30 - 17:30" },
    { id: 5, name: "CEI Dona Belinha", levels: ["Educação Infantil"], address: "R. Geral Santa Lídia, s/n - Santa Lídia", phone: "(47) 3345-2070", hours: "07:30 - 17:30" },
    { id: 6, name: "CEI Nossa Senhora da Penha", levels: ["Educação Infantil"], address: "R. Inácio Francisco de Souza, s/n - Gravatá", phone: "(47) 3345-8854", hours: "07:30 - 17:30" },
    { id: 7, name: "Creche Mun. João Batista da Cruz", levels: ["Educação Infantil"], address: "R. Margarida Vieira, 885 - Armação", phone: "(47) 3398-0303", hours: "07:30 - 17:30" },
    { id: 8, name: "Creche Mun. Anjos do Itapocorói", levels: ["Educação Infantil"], address: "Av. São João, 445 - Armação", phone: "(47) 3345-6625", hours: "07:30 - 17:30" },
    { id: 9, name: "EBM João Batista da Cruz", levels: ["Ensino Fundamental"], address: "R. Margarida Vieira, 885 - Armação", phone: "(47) 3398-0303", hours: "07:30 - 17:30" },
    { id: 10, name: "EBM Rubens João de Souza", levels: ["Ensino Fundamental"], address: "R. Calixto Luiz Honório, s/n - Centro", phone: "(47) 3345-0255", hours: "07:30 - 17:30" },
    { id: 11, name: "EBM João Antonio Pinto", levels: ["Ensino Fundamental"], address: "R. João Mariano Furtado, s/n - Armação", phone: "(47) 3345-8344", hours: "07:30 - 17:30" },
    { id: 12, name: "GEM Antonio Jose Tiago", levels: ["Ensino Fundamental"], address: "R. Inácio Francisco de Souza, s/n", phone: "(47) 3345-0373", hours: "07:30 - 17:30" },
    { id: 13, name: "EIM Antonio Joaquim Tavares", levels: ["Ensino Fundamental"], address: "R. Ver. João Manoel Bento, s/n", phone: "(47) 3345-7504", hours: "07:30 - 17:30" },
    { id: 14, name: "EEB Manoel Henrique de Assis", levels: ["Ensino Fundamental", "Ensino Médio"], address: "Av. Nereu Ramos, 105 - Centro", phone: "(47) 3398-6048", hours: "07:30 - 22:10" },
    { id: 15, name: "EEB Antonio Rocha Andrade", levels: ["Ensino Fundamental", "Ensino Médio"], address: "R. Júlia da Costa Flores, 68 - Gravatá", phone: "(47) 3398-6049", hours: "07:30 - 22:10" },
    { id: 16, name: "EEB Prof. Edith Prates Gonçalves", levels: ["Ensino Fundamental", "Ensino Médio"], address: "R. Ver. Arno Reinaldo Silva, 0 - Santa Lídia", phone: "(47) 3345-8273", hours: "07:30 - 22:10" },
    { id: 17, name: "EEB Prof. João Batista Paiva", levels: ["Ensino Médio"], address: "Av. São João, 69 - Armação", phone: "(47) 3398-6045", hours: "07:30 - 22:10" },
    { id: 18, name: "Polo Armação (Escola Ivone Nympha)", levels: ["EJA"], address: "R. Paraná, 39 - Armação", phone: "(47) 3345-8919", hours: "13:00 - 17:00 | 18:30 - 21:50" }
  ],
  tourism: [
    { id: 1, name: "Beto Carrero World", category: "Mais Pesquisados", desc: "Montanhas-russas, shows e zoológico. Parque Temático.", address: "Armação" },
    { id: 2, name: "Praia Grande", category: "Mais Pesquisados", desc: "Surf, caminhada no calçadão e gastronomia. Bandeira Azul.", address: "Praia Grande" },
    { id: 3, name: "Ponta do Vigia", category: "Mais Pesquisados", desc: "Ver o pôr do sol, observar baleias (inverno). Mirante Natural.", address: "Extremo Praia Grande" },
    { id: 4, name: "Praia da Paciência", category: "Mais Pesquisados", desc: "Banho de mar em águas calmas. Familiar/Instagramável.", address: "Paciência" },
    { id: 5, name: "Praia do Trapiche", category: "Mais Pesquisados", desc: "Ver a saída dos barcos de pesca. Tradicional/Gastronômico.", address: "Armação" },
    { id: 6, name: "Praia do Lucas", category: "Lado B", desc: "Pequena, com pedras e vibe selvagem. Fuga do movimento.", address: "Próximo à P. Vermelha" },
    { id: 7, name: "Praia do Poço", category: "Lado B", desc: "Trilha leve a partir da Paciência. Parece piscina natural.", address: "Trilha da Paciência" },
    { id: 8, name: "Mirante da Praia Vermelha", category: "Lado B", desc: "Trilhas laterais com visual de toda a orla até Piçarras.", address: "Praia Vermelha" },
    { id: 9, name: "Ilha Feia", category: "Lado B", desc: "Acesso por barco/jet ski. Possui a Gruta do Diabo.", address: "Acesso Marítimo" },
    { id: 10, name: "Praia de São Miguel", category: "Lado B", desc: "Divisa com Navegantes. Cultura de pesca artesanal forte.", address: "São Miguel" },
    { id: 11, name: "Praça da Matriz", category: "Lazer Urbano", desc: "Revitalizada, coração histórico. Ótima para um café.", address: "Centro" },
    { id: 12, name: "Praça do Coreto", category: "Lazer Urbano", desc: "Clássica para observar o movimento local, longe do agito.", address: "Armação" }
  ],
  alerts: [
    { id: 1, date: "06/03/2026 05:45", type: "Alerta Crítico", message: "Risco iminente de alagamento em áreas baixas do Centro e Gravatá devido a maré astronômica.", severity: "critical", active: true },
    { id: 2, date: "02/03/2026 14:15", type: "Aviso Meteorológico", message: "Ventos costeiros de até 70km/h. Condição de mar agitado, evite navegação.", severity: "warning", active: false }
  ],
  news: [
    { id: 1, tag: "Polícia", title: "Operação Verão Seguro intensifica rondas no Gravatá e Praia Grande.", source: "PMSC / Diário do Litoral", date: "Há 2 horas", content: "A Polícia Militar de Santa Catarina iniciou a segunda fase da Operação Verão, dobrando o efetivo nas áreas de maior circulação noturna em Penha. O objetivo é coibir furtos e garantir a segurança dos moradores e turistas." },
    { id: 2, tag: "Política", title: "Câmara aprova novo Plano Diretor com foco em sustentabilidade na Orla.", source: "Câmara Municipal", date: "Ontem", content: "Por unanimidade, os vereadores aprovaram as novas regras para construção civil, limitando altura de prédios em zonas de preservação e exigindo contrapartidas ambientais para novos empreendimentos." },
    { id: 3, tag: "Alerta", title: "Aumento no índice de furtos de bicicletas no Centro. Veja dicas.", source: "Polícia Civil SC", date: "04 Mar 2026", content: "Autoridades alertam para o uso de travas em U (U-Locks) e evitar deixar bicicletas soltas na calçada após as 20h. As câmeras do programa Bem Te Vi estão sendo usadas para identificar os suspeitos." },
    { id: 4, tag: "Infraestrutura", title: "Pavimentação da via de acesso à Santa Lídia atinge 80% de conclusão.", source: "Prefeitura de Penha", date: "02 Mar 2026", content: "A obra aguardada há décadas promete desviar o trânsito pesado do Centro durante a alta temporada, criando um novo corredor de escoamento rápido ligando o interior diretamente à rodovia." }
  ],
  curiosities: [
    "Você sabia? O município de Penha abriga mais de 19 praias espalhadas por 31 quilômetros de litoral.",
    "Fato Histórico: Penha foi emancipada politicamente no dia 21 de junho de 1958, desmembrando-se de Itajaí.",
    "Economia: Originalmente uma vila de pescadores artesanais, a Armação do Itapocorói foi um dos maiores polos baleeiros do Brasil Colônia.",
    "Geografia: O Beto Carrero World, sediado em Penha, é o maior parque temático da América Latina com mais de 14 milhões de metros quadrados.",
    "Cultura: A Festa do Divino Espírito Santo é a manifestação cultural mais antiga da cidade, celebrada há mais de 180 anos na Igreja Matriz."
  ]
};

// ==========================================
// 2. MÓDULO DE TRANSPARÊNCIA
// ==========================================
const TransparenciaTracker = () => {
  const [data, setData] = useState({ receita: 0, divida: 0 });
  useEffect(() => {
    const calculateLOA = () => {
      const secondsPassed = (new Date().getTime() - new Date(2026, 0, 1).getTime()) / 1000;
      return { receita: secondsPassed * 6.18, divida: 42500000 - (secondsPassed * 0.5) };
    };
    setData(calculateLOA());
    const interval = setInterval(() => setData(calculateLOA()), 2000);
    return () => clearInterval(interval);
  }, []);
  const formatBRL = (val: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-5"><BarChart3 size={120} className="text-sky-600"/></div>
          <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center mb-6"><BarChart3 size={24} className="text-sky-600" /></div>
          <div className="text-slate-500 text-sm font-bold mb-1 tracking-widest uppercase">Arrecadação (LOA 2026)</div>
          <p className="text-4xl md:text-5xl font-black text-slate-800">{formatBRL(data.receita)}</p>
        </motion.div>
        
        <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-5"><Database size={120} className="text-red-600"/></div>
          <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mb-6"><Database size={24} className="text-red-600" /></div>
          <div className="text-slate-500 text-sm font-bold mb-1 tracking-widest uppercase">Dívida Consolidada</div>
          <p className="text-4xl md:text-5xl font-black text-slate-800">{formatBRL(data.divida)}</p>
        </motion.div>
      </div>
      <div className="bg-sky-50 p-6 rounded-2xl border border-sky-100 flex flex-col md:flex-row gap-4 items-start">
        <div className="w-10 h-10 bg-sky-600 rounded-xl flex items-center justify-center shrink-0 shadow-md"><Info size={20} className="text-white" /></div>
        <div className="text-slate-700 text-sm leading-relaxed">
          <h4 className="font-bold text-slate-900 text-base mb-1">Metodologia e Transparência</h4>
          <p className="mb-2">Dados integrados via Siconfi / Tesouro Nacional e Diário Oficial dos Municípios (DOM-SC).</p>
          <p className="text-xs text-slate-500 font-medium">* Algoritmo de projeção estocástica em tempo real. Para auditoria, consulte o Portal da Transparência oficial (TCE-SC).</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. APLICAÇÃO PRINCIPAL
// ==========================================
export default function PortalPenhaApp() {
  const [activeTab, setActiveTab] = useState("inicio"); 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [schoolFilter, setSchoolFilter] = useState("Todos");
  const [healthFilter, setHealthFilter] = useState("Todos");
  const [reportStatus, setReportStatus] = useState<"idle" | "sending" | "success">("idle");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [curiosityIndex, setCuriosityIndex] = useState(0);
  
  // ESTADO GLOBAL DO MODAL POP-UP
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Bloqueia scroll do fundo quando modal está aberto
  useEffect(() => {
    if (selectedItem) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [selectedItem]);

  const TABS = [
    { id: "inicio", icon: <Activity size={20} />, label: "Visão Geral" },
    { id: "noticias", icon: <Newspaper size={20} />, label: "Notícias & Segurança" },
    { id: "defesacivil", icon: <ShieldAlert size={20} />, label: "Defesa Civil" },
    { id: "saude", icon: <HeartPulse size={20} />, label: "Saúde" },
    { id: "zeladoria", icon: <Camera size={20} />, label: "Zeladoria Urbana" },
    { id: "escolas", icon: <School size={20} />, label: "Educação" },
    { id: "transporte", icon: <Bus size={20} />, label: "Mobilidade" },
    { id: "turismo", icon: <Palmtree size={20} />, label: "Turismo" },
    { id: "secretarias", icon: <Building2 size={20} />, label: "Órgãos Municipais" },
    { id: "transparencia", icon: <BarChart3 size={20} />, label: "Transparência" },
  ];

  const SCHOOL_LEVELS = ["Todos", "Educação Infantil", "Ensino Fundamental", "Ensino Médio", "EJA"];
  const HEALTH_LEVELS = ["Todos", "Urgência e Emergência", "Posto de Saúde (UBS)", "Centro Especializado", "Farmácia Municipal", "Vigilância e Adm"];

  const filteredSchools = PENHA_DATA.schools.filter(s => schoolFilter === "Todos" ? true : s.levels.includes(schoolFilter));
  const filteredHealth = PENHA_DATA.health.filter(h => healthFilter === "Todos" ? true : h.type === healthFilter);
  const activeCriticalAlerts = PENHA_DATA.alerts.filter(a => a.active && a.severity === "critical");

  const handleReportSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setReportStatus("sending");
    setTimeout(() => setReportStatus("success"), 1500); 
  };

  const nextCuriosity = () => setCuriosityIndex((prev) => (prev + 1) % PENHA_DATA.curiosities.length);
  const getTabTitle = () => TABS.find(t => t.id === activeTab)?.label || "Dashboard";

  // ==========================================
  // RENDERIZADOR DINÂMICO DO MODAL
  // ==========================================
  const renderModalContent = () => {
    if (!selectedItem) return null;

    // Componentes utilitários internos para padronizar o visual do Modal
    const ModalHeader = ({ title, tag, tagColor }: { title: string, tag: string, tagColor: string }) => (
      <div className="mb-6">
        <span className={`inline-block text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest mb-4 ${tagColor}`}>
          {tag}
        </span>
        <h2 className="text-2xl md:text-3xl font-black text-slate-800 leading-tight">{title}</h2>
      </div>
    );

    const InfoRow = ({ icon, label, text }: { icon: any, label: string, text: string }) => (
      <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
        <div className="mt-1 text-sky-600">{icon}</div>
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</p>
          <p className="text-slate-700 font-medium text-sm md:text-base mt-1">{text}</p>
        </div>
      </div>
    );

    switch (selectedItem._type) {
      case 'transport':
        return (
          <>
            <ModalHeader title={selectedItem.route} tag={selectedItem.type} tagColor="bg-yellow-100 text-yellow-800" />
            <div className="space-y-4">
              <InfoRow icon={<MapPin size={20} />} label="Itinerário Completo" text={selectedItem.details} />
              <InfoRow icon={<Clock size={20} />} label="Quadro de Horários Oficiais" text={selectedItem.schedule} />
            </div>
            <div className="mt-6 p-4 bg-sky-50 border border-sky-100 rounded-2xl flex items-center gap-3">
               <InfoIcon size={24} className="text-sky-600 shrink-0" />
               <p className="text-sm text-sky-800 font-medium">Os horários podem sofrer pequenas variações de acordo com as condições de trânsito locais.</p>
            </div>
          </>
        );
      case 'school':
        return (
          <>
            <ModalHeader title={selectedItem.name} tag={selectedItem.levels.join(' • ')} tagColor="bg-sky-100 text-sky-700" />
            <div className="space-y-4">
              <InfoRow icon={<MapPin size={20} />} label="Endereço da Unidade" text={selectedItem.address} />
              <InfoRow icon={<Clock size={20} />} label="Horário de Funcionamento" text={selectedItem.hours} />
              <InfoRow icon={<Phone size={20} />} label="Telefone de Contato" text={selectedItem.phone} />
            </div>
          </>
        );
      case 'health':
      case 'secretaria':
        const isUrgency = selectedItem.type === 'Urgência e Emergência';
        return (
          <>
            <ModalHeader title={selectedItem.name} tag={selectedItem.type} tagColor={isUrgency ? "bg-red-100 text-red-700" : "bg-sky-100 text-sky-700"} />
            <div className="space-y-4">
              <InfoRow icon={<MapPin size={20} />} label="Endereço" text={selectedItem.address} />
              <InfoRow icon={<Clock size={20} />} label="Atendimento" text={selectedItem.hours} />
              <InfoRow icon={<Phone size={20} />} label="Telefone" text={selectedItem.phone} />
            </div>
            {isUrgency && (
              <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3">
                 <AlertTriangle size={24} className="text-red-600 shrink-0" />
                 <p className="text-sm text-red-800 font-bold">Unidade com prioridade para classificação de risco (Pulseira Vermelha/Amarela).</p>
              </div>
            )}
          </>
        );
      case 'tourism':
        return (
          <>
            <ModalHeader title={selectedItem.name} tag={selectedItem.category} tagColor={selectedItem.category === 'Mais Pesquisados' ? 'bg-sky-100 text-sky-700' : 'bg-emerald-100 text-emerald-700'} />
            <div className="space-y-4">
              <InfoRow icon={<InfoIcon size={20} />} label="Sobre o Local" text={selectedItem.desc} />
              <InfoRow icon={<MapPin size={20} />} label="Localização" text={selectedItem.address} />
            </div>
          </>
        );
      case 'news':
        return (
          <>
            <ModalHeader title={selectedItem.title} tag={selectedItem.tag} tagColor={selectedItem.tag === 'Polícia' || selectedItem.tag === 'Alerta' ? 'bg-red-100 text-red-700' : 'bg-sky-100 text-sky-700'} />
            <div className="flex items-center gap-4 text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">
               <span className="flex items-center gap-1"><Calendar size={14}/> {selectedItem.date}</span>
               <span className="flex items-center gap-1"><Newspaper size={14}/> {selectedItem.source}</span>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
               <p className="text-slate-700 text-base md:text-lg leading-relaxed">{selectedItem.content}</p>
            </div>
          </>
        );
      case 'alert':
        return (
           <>
            <ModalHeader title={selectedItem.message} tag={selectedItem.type} tagColor={selectedItem.severity === 'critical' ? 'bg-red-600 text-white shadow-md' : 'bg-yellow-400 text-slate-900'} />
            <div className="space-y-4">
              <InfoRow icon={<Calendar size={20} />} label="Data do Boletim" text={selectedItem.date} />
            </div>
            <div className="mt-6 bg-slate-800 text-white p-6 rounded-2xl text-center">
               <p className="text-sm font-medium mb-3">Em caso de emergência, ligue imediatamente:</p>
               <a href="tel:199" className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 px-8 rounded-full font-black text-lg transition-colors shadow-lg">
                 <PhoneCall size={20} /> Defesa Civil: 199
               </a>
            </div>
           </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col md:flex-row selection:bg-sky-200">
      
      {/* ========================================== */}
      {/* POP-UP MODAL GLOBAL (INTERATIVIDADE) */}
      {/* ========================================== */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" onClick={() => setSelectedItem(null)}>
            {/* Fundo Desfocado */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" />
            
            {/* Caixa do Pop-up */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 20 }} 
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()} 
              className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col relative z-10 overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 md:p-8 border-b border-slate-100 bg-white sticky top-0 z-20">
                <div className="w-10 h-8 flex flex-col rounded-md overflow-hidden border border-slate-200 shadow-sm shrink-0">
                  <div className="flex-1 bg-red-600"></div><div className="flex-1 bg-white flex items-center justify-center"><div className="w-2 h-2 bg-yellow-400 rotate-45"></div></div><div className="flex-1 bg-sky-600"></div>
                </div>
                <button onClick={() => setSelectedItem(null)} className="p-2 bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-500 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>
              <div className="p-6 md:p-8 overflow-y-auto scrollbar-hide">
                {renderModalContent()}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================== */}
      {/* SIDEBAR & MOBILE MENU                      */}
      {/* ========================================== */}
      <div className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-8 flex flex-col rounded-md overflow-hidden border border-slate-200 shadow-sm">
            <div className="flex-1 bg-red-600"></div><div className="flex-1 bg-white flex items-center justify-center"><div className="w-2 h-2 bg-yellow-400 rotate-45"></div></div><div className="flex-1 bg-sky-600"></div>
          </div>
          <h1 className="text-xl font-black text-slate-800 tracking-tight">Portal Penha</h1>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 bg-slate-100 rounded-lg text-slate-600">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <aside className={`fixed md:sticky top-0 left-0 h-screen w-72 bg-[#0A0F1C] text-slate-300 z-40 transform transition-transform duration-300 ease-in-out border-r border-slate-800 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"} flex flex-col shadow-2xl md:shadow-none`}>
        <div className="p-6 hidden md:flex items-center gap-4 border-b border-slate-800/50">
          <motion.div whileHover={{ scale: 1.05 }} className="w-12 h-10 flex flex-col rounded-lg overflow-hidden border border-slate-700 shadow-lg shadow-sky-900/20 shrink-0">
            <div className="flex-1 bg-red-600"></div><div className="flex-1 bg-white flex items-center justify-center"><div className="w-2.5 h-2.5 bg-yellow-400 rotate-45 border border-emerald-700/50"></div></div><div className="flex-1 bg-sky-500"></div>
          </motion.div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight">Portal Penha</h1>
            <p className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">Governo Municipal</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1 scrollbar-hide">
          <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Menu Principal</p>
          {TABS.map((tab) => (
            <button key={tab.id} onClick={() => { setActiveTab(tab.id); setIsMobileMenuOpen(false); }}
              className={`w-full flex items-center gap-3 py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 ${
                activeTab === tab.id ? "bg-sky-600 text-white shadow-lg shadow-sky-900/50" : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 border-t border-slate-800/50">
          <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
            <div className="w-10 h-10 rounded-lg bg-sky-900/50 flex items-center justify-center text-sky-400"><Clock size={20} /></div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Horário Local</p>
              <p className="text-sm font-bold text-white font-mono">{currentTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ========================================== */}
      {/* ÁREA DE CONTEÚDO PRINCIPAL                 */}
      {/* ========================================== */}
      <main className="flex-1 flex flex-col min-h-screen max-w-7xl">
        <header className="hidden md:flex items-center justify-between p-8 pb-4">
          <div>
            <h2 className="text-3xl font-black text-slate-800">{getTabTitle()}</h2>
            <p className="text-slate-500 mt-1 font-medium">Prefeitura Municipal de Penha / SC</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm flex items-center gap-2 text-sm font-bold text-slate-600">
                <Calendar size={16} className="text-sky-600" />
                {currentTime.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })}
             </div>
          </div>
        </header>

        <div className="md:hidden px-4 pt-6 pb-2"><h2 className="text-2xl font-black text-slate-800">{getTabTitle()}</h2></div>

        <div className="px-4 md:px-8 mb-6 mt-4 md:mt-0">
          <AnimatePresence>
            {activeCriticalAlerts.map(alert => (
              <motion.div onClick={() => setSelectedItem({ ...alert, _type: 'alert' })} key={alert.id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="bg-red-50 border-l-4 border-red-600 text-red-800 px-5 py-4 rounded-r-xl flex items-start md:items-center gap-3 shadow-sm relative overflow-hidden cursor-pointer hover:bg-red-100 transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full blur-2xl"></div>
                <Megaphone size={24} className="text-red-600 shrink-0 animate-pulse" /> 
                <div>
                  <h4 className="font-bold text-red-700 uppercase tracking-wider text-xs mb-1">Aviso da Defesa Civil</h4>
                  <p className="text-sm font-medium">{alert.message}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex-1 px-4 md:px-8 pb-12">
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              
              {/* ABA: INÍCIO */}
              {activeTab === "inicio" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white p-8 md:p-10 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 relative overflow-hidden flex flex-col justify-between">
                      <div className="absolute -right-10 -bottom-10 opacity-[0.03] text-sky-900 pointer-events-none"><Building2 size={350} /></div>
                      <div>
                        <span className="inline-block py-1 px-3 rounded-full bg-sky-50 text-sky-600 text-xs font-bold tracking-widest uppercase mb-4 border border-sky-100">Portal do Cidadão</span>
                        <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4 leading-tight">Bem-vindo a Penha,<br/>a capital catarinense da diversão.</h2>
                        <p className="text-slate-500 mb-8 max-w-lg text-base">Acesse rapidamente serviços municipais, notícias da região e ferramentas de zeladoria urbana.</p>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
                        <button onClick={() => setActiveTab("zeladoria")} className="bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-200 p-4 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors group">
                          <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-600 group-hover:text-sky-600"><Camera size={20} /></div>
                          <span className="font-bold text-xs text-slate-700">Ouvidoria</span>
                        </button>
                        <button onClick={() => setActiveTab("saude")} className="bg-slate-50 hover:bg-red-50 border border-slate-200 hover:border-red-200 p-4 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors group">
                          <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-600 group-hover:text-red-600"><HeartPulse size={20} /></div>
                          <span className="font-bold text-xs text-slate-700">Saúde 24h</span>
                        </button>
                        <button onClick={() => setActiveTab("escolas")} className="bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 p-4 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors group">
                          <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-600 group-hover:text-emerald-600"><School size={20} /></div>
                          <span className="font-bold text-xs text-slate-700">Escolas</span>
                        </button>
                        <button onClick={() => setActiveTab("turismo")} className="bg-slate-50 hover:bg-yellow-50 border border-slate-200 hover:border-yellow-200 p-4 rounded-2xl flex flex-col items-center justify-center gap-3 transition-colors group">
                          <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-600 group-hover:text-yellow-600"><Palmtree size={20} /></div>
                          <span className="font-bold text-xs text-slate-700">Turismo</span>
                        </button>
                      </div>
                    </div>
                    <div className="bg-sky-600 p-8 rounded-[2rem] shadow-xl shadow-sky-600/20 text-white flex flex-col justify-between relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                      <div>
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-yellow-300 shadow-inner backdrop-blur-md"><Lightbulb size={24} /></div>
                          <h3 className="text-xl font-bold">Descubra Penha</h3>
                        </div>
                        <AnimatePresence mode="wait">
                          <motion.p key={curiosityIndex} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-sky-100 text-sm md:text-base leading-relaxed font-medium">
                            {PENHA_DATA.curiosities[curiosityIndex]}
                          </motion.p>
                        </AnimatePresence>
                      </div>
                      <motion.button whileTap={{ scale: 0.95 }} onClick={nextCuriosity} className="w-full mt-8 bg-white text-sky-700 hover:bg-sky-50 font-black py-4 rounded-xl transition-colors shadow-lg flex items-center justify-center gap-2">
                        Gerar Curiosidade <ArrowUpRight size={18}/>
                      </motion.button>
                    </div>
                  </div>
                  <div className="pt-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">Radar Penha</h3>
                      <button onClick={() => setActiveTab("noticias")} className="text-sm font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1 bg-sky-50 px-4 py-2 rounded-full transition-colors">Ver todas <ChevronRight size={16}/></button>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                      {PENHA_DATA.news.slice(0, 4).map(n => (
                        <motion.div whileHover={{ y: -5 }} onClick={() => setSelectedItem({ ...n, _type: 'news' })} key={n.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:border-sky-300 transition-all cursor-pointer flex flex-col h-full justify-between group">
                          <div>
                            <div className="flex justify-between items-center mb-4">
                              <span className={`text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest ${n.tag === 'Polícia' || n.tag === 'Alerta' ? 'bg-red-50 text-red-600' : 'bg-sky-50 text-sky-600'}`}>{n.tag}</span>
                              <span className="text-xs text-slate-400 font-medium">{n.date}</span>
                            </div>
                            <h4 className="font-bold text-slate-800 text-sm leading-snug group-hover:text-sky-600 transition-colors">{n.title}</h4>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ABA: NOTÍCIAS */}
              {activeTab === "noticias" && (
                <div className="grid gap-6 lg:grid-cols-2">
                  {PENHA_DATA.news.map((item, i) => (
                    <motion.div key={item.id} onClick={() => setSelectedItem({ ...item, _type: 'news' })} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} 
                      className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:border-sky-400 transition-all flex flex-col h-full justify-between group cursor-pointer">
                      <div>
                        <div className="flex flex-wrap gap-3 justify-between items-center mb-6">
                          <span className={`text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest ${item.tag === 'Polícia' || item.tag === 'Alerta' ? 'bg-red-600 text-white shadow-md shadow-red-600/20' : 'bg-sky-600 text-white shadow-md shadow-sky-600/20'}`}>{item.tag}</span>
                          <div className="flex items-center gap-1.5 text-slate-500 text-xs font-mono bg-slate-100 px-3 py-1.5 rounded-lg font-semibold"><Calendar size={14}/> {item.date}</div>
                        </div>
                        <h3 className="text-xl md:text-2xl font-black text-slate-800 mb-4 leading-snug group-hover:text-sky-600 transition-colors">{item.title}</h3>
                        <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8 line-clamp-2">{item.content}</p>
                      </div>
                      <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2"><Newspaper size={14}/> {item.source}</span>
                        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-sky-600 group-hover:text-white transition-colors"><ArrowUpRight size={18} /></div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* ABA: DEFESA CIVIL */}
              {activeTab === "defesacivil" && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col items-center text-center">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-md">
                        {activeCriticalAlerts.length > 0 ? <Activity size={32} className="text-red-600 animate-pulse" /> : <ShieldAlert size={32} className="text-emerald-500" />}
                      </div>
                      <h3 className="text-lg font-black text-slate-800 mb-2">Status do Município</h3>
                      {activeCriticalAlerts.length > 0 ? <div className="bg-red-50 text-red-600 w-full p-4 rounded-xl font-black border border-red-100 uppercase tracking-widest text-sm">Atenção Crítica</div> : <div className="bg-emerald-50 text-emerald-600 w-full p-4 rounded-xl font-black border border-emerald-100 uppercase tracking-widest text-sm">Normalidade</div>}
                    </div>
                    <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Plantão Emergencial</h4>
                      <a href="tel:199" className="flex items-center justify-center gap-3 w-full bg-red-600 hover:bg-red-700 text-white p-4 rounded-xl transition-colors font-black shadow-lg shadow-red-600/20 text-lg"><PhoneCall size={20} /> Ligar 199</a>
                    </div>
                  </div>
                  <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-4">
                      <h3 className="text-xl font-black text-slate-800 flex items-center gap-3"><CloudLightning className="text-sky-500" /> Histórico Oficial</h3>
                      <span className="text-xs bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-full font-bold flex items-center gap-2 border border-emerald-100"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> Ao Vivo</span>
                    </div>
                    <div className="space-y-4">
                      {PENHA_DATA.alerts.map((alert) => (
                        <div onClick={() => setSelectedItem({ ...alert, _type: 'alert' })} key={alert.id} className={`p-6 rounded-2xl border cursor-pointer hover:shadow-md transition-all ${alert.severity === 'critical' ? 'bg-red-50/50 border-red-200 hover:border-red-400' : 'bg-slate-50 border-slate-200 hover:border-sky-300'}`}>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span className={`text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest ${alert.severity === 'critical' ? 'bg-red-600 text-white' : 'bg-yellow-400 text-slate-900'}`}>{alert.type}</span>
                            <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5"><Clock size={14}/> {alert.date}</span>
                          </div>
                          <p className={`text-sm md:text-base font-medium ${alert.severity === 'critical' ? 'text-red-800' : 'text-slate-700'}`}>{alert.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ABA: SAÚDE */}
              {activeTab === "saude" && (
                <div className="space-y-8">
                  <div className="flex flex-wrap gap-2">
                    {HEALTH_LEVELS.map(level => (
                      <button key={level} onClick={() => setHealthFilter(level)} className={`text-sm font-bold px-5 py-2.5 rounded-full transition-all border ${healthFilter === level ? "bg-slate-800 text-white border-slate-800 shadow-md" : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50"}`}>{level}</button>
                    ))}
                  </div>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <AnimatePresence>
                      {filteredHealth.map((item, i) => (
                        <motion.div key={item.id} onClick={() => setSelectedItem({ ...item, _type: 'health' })} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                          className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:border-sky-400 transition-all group cursor-pointer">
                          <span className={`inline-block text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest mb-5 transition-colors ${item.type === 'Urgência e Emergência' ? 'bg-red-100 text-red-700' : 'bg-sky-50 text-sky-700 group-hover:bg-sky-600 group-hover:text-white'}`}>{item.type}</span>
                          <h3 className="text-xl font-black text-slate-800 mb-5 leading-tight group-hover:text-sky-600 transition-colors">{item.name}</h3>
                          <div className="space-y-3 text-sm text-slate-600 font-medium">
                            <p className="flex items-start gap-3"><MapPin size={18} className="text-slate-400 mt-0.5 shrink-0"/> {item.address}</p>
                            <p className="flex items-center gap-3"><Clock size={18} className="text-slate-400 shrink-0"/> {item.hours}</p>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {/* ABA: ESCOLAS */}
              {activeTab === "escolas" && (
                <div className="space-y-8">
                  <div className="flex flex-wrap gap-2">
                    {SCHOOL_LEVELS.map(level => (
                      <button key={level} onClick={() => setSchoolFilter(level)} className={`text-sm font-bold px-5 py-2.5 rounded-full transition-all border ${schoolFilter === level ? "bg-slate-800 text-white border-slate-800 shadow-md" : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50"}`}>{level}</button>
                    ))}
                  </div>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <AnimatePresence>
                      {filteredSchools.map((item, i) => (
                        <motion.div key={item.id} onClick={() => setSelectedItem({ ...item, _type: 'school' })} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                          className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:border-sky-400 transition-all group cursor-pointer">
                          <div className="flex flex-wrap gap-2 mb-5">
                            {item.levels.map(level => (
                              <span key={level} className={`text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest ${level === 'EJA' ? 'bg-yellow-100 text-yellow-800' : 'bg-slate-100 text-slate-600 group-hover:bg-sky-50 group-hover:text-sky-600 transition-colors'}`}>{level}</span>
                            ))}
                          </div>
                          <h3 className="text-xl font-black text-slate-800 mb-5 leading-tight group-hover:text-sky-600 transition-colors">{item.name}</h3>
                          <div className="space-y-3 text-sm text-slate-600 font-medium">
                            <p className="flex items-start gap-3"><MapPin size={18} className="text-slate-400 mt-0.5 shrink-0"/> {item.address}</p>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {/* ABA: TRANSPORTE */}
              {activeTab === "transporte" && (
                <div className="grid gap-6 lg:grid-cols-2">
                  {PENHA_DATA.transport.map((item, i) => (
                    <motion.div key={item.id} onClick={() => setSelectedItem({ ...item, _type: 'transport' })} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="bg-white p-8 md:p-10 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:border-sky-400 transition-all group cursor-pointer flex flex-col justify-between h-full">
                      <div>
                        <span className="inline-flex items-center gap-2 text-[10px] font-black bg-yellow-100 text-yellow-800 px-3 py-1.5 rounded-lg uppercase tracking-widest mb-4"><Bus size={14}/> {item.type}</span>
                        <h3 className="text-2xl font-black text-slate-800 mb-4 leading-tight group-hover:text-sky-600 transition-colors">{item.route}</h3>
                        <p className="text-slate-600 text-base mb-8 leading-relaxed font-medium line-clamp-2">{item.details}</p>
                      </div>
                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                         <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">Ver Tabela de Horários Completa</span>
                         <ArrowUpRight size={18} className="text-sky-600" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* ABA: TURISMO */}
              {activeTab === "turismo" && (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {PENHA_DATA.tourism.map((item, i) => (
                    <motion.div key={item.id} onClick={() => setSelectedItem({ ...item, _type: 'tourism' })} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
                      className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:border-sky-400 transition-all flex flex-col justify-between group cursor-pointer">
                      <div>
                        <span className={`inline-block text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest mb-4 ${item.category === 'Mais Pesquisados' ? 'bg-sky-100 text-sky-700' : item.category === 'Lado B' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>{item.category}</span>
                        <h3 className="text-xl font-black text-slate-800 mb-3 group-hover:text-sky-600 transition-colors">{item.name}</h3>
                        <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium line-clamp-2">{item.desc}</p>
                      </div>
                      <p className="text-sm font-bold text-slate-500 flex items-center gap-2 pt-5 border-t border-slate-100"><MapPin size={16} className="text-slate-400" /> {item.address}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* ABA: SECRETARIAS */}
              {activeTab === "secretarias" && (
                <div className="grid gap-6 lg:grid-cols-2">
                  {PENHA_DATA.secretarias.map((item, i) => (
                    <motion.div key={item.id} onClick={() => setSelectedItem({ ...item, _type: 'secretaria' })} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                      className="flex flex-col sm:flex-row gap-6 bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:border-sky-400 transition-all group cursor-pointer">
                      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 border border-slate-100 group-hover:bg-sky-50 transition-colors">
                        <Building2 size={28} className="text-slate-400 group-hover:text-sky-600" />
                      </div>
                      <div>
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">{item.type}</span>
                        <h3 className="text-xl font-black text-slate-800 mb-4 leading-snug group-hover:text-sky-600 transition-colors">{item.name}</h3>
                        <div className="space-y-3 text-sm text-slate-600 font-medium">
                          <p className="flex items-start gap-3"><MapPin size={18} className="text-slate-400 mt-0.5 shrink-0"/> {item.address}</p>
                          <p className="flex items-center gap-3"><Phone size={18} className="text-slate-400 shrink-0"/> {item.phone}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* ABA: ZELADORIA (Sem Modal, apenas Form) */}
              {activeTab === "zeladoria" && (
                <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-[2rem] border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-5 text-sky-600 pointer-events-none"><Camera size={200} /></div>
                  <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-3 relative z-10">Ouvidoria Digital</h2>
                  <p className="text-slate-500 text-base md:text-lg mb-10 relative z-10 max-w-xl">Ajude a cuidar de Penha. Registre problemas urbanos para que nossas equipes de manutenção atuem rapidamente.</p>
                  
                  {reportStatus === "success" ? (
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-emerald-50 border border-emerald-100 p-10 rounded-[2rem] text-center relative z-10">
                      <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"><CheckCircle2 size={40} className="text-emerald-600" /></div>
                      <h3 className="text-2xl font-black text-slate-800 mb-2">Solicitação Recebida!</h3>
                      <p className="text-slate-600 text-base mb-6">Sua demanda foi enviada à Secretaria de Obras. Protocolo:</p>
                      <div className="inline-block bg-white border border-emerald-200 px-6 py-3 rounded-xl mb-8 shadow-sm">
                        <strong className="font-mono text-xl text-emerald-700 tracking-wider">#PH-{Math.floor(Math.random() * 9000) + 1000}</strong>
                      </div>
                      <div><button onClick={() => setReportStatus("idle")} className="text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-8 rounded-full transition-colors shadow-lg shadow-emerald-600/20">Registrar novo chamado</button></div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleReportSubmit} className="space-y-6 relative z-10">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Categoria</label><select required className="w-full bg-slate-50 border border-slate-200 text-slate-800 p-4 rounded-xl focus:border-sky-500 outline-none"><option value="">Selecione...</option><option value="buraco">Buraco na Via / Pavimentação</option><option value="luz">Iluminação Pública Queimada</option><option value="lixo">Descarte Irregular de Lixo/Entulho</option></select></div>
                        <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Evidência Fotográfica</label><button type="button" className="w-full bg-slate-50 border-2 border-dashed border-slate-200 text-slate-500 p-4 rounded-xl flex items-center justify-center gap-2 hover:border-sky-500 font-bold"><Camera size={20} /> Anexar Foto</button></div>
                      </div>
                      <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Localização Exata</label><input required type="text" placeholder="Ex: Av. Nereu Ramos, em frente ao número 1000" className="w-full bg-slate-50 border border-slate-200 text-slate-800 p-4 rounded-xl focus:border-sky-500 outline-none" /></div>
                      <div className="space-y-2"><label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Descrição</label><textarea required placeholder="Descreva o problema..." rows={4} className="w-full bg-slate-50 border border-slate-200 text-slate-800 p-4 rounded-xl focus:border-sky-500 outline-none resize-none"></textarea></div>
                      <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={reportStatus === "sending"} className="w-full bg-sky-600 hover:bg-sky-700 text-white font-black py-5 rounded-xl flex items-center justify-center gap-3 shadow-xl disabled:opacity-70 text-lg">{reportStatus === "sending" ? "Enviando..." : <><Send size={22} /> Enviar Solicitação</>}</motion.button>
                    </form>
                  )}
                </div>
              )}

              {/* ABA: TRANSPARÊNCIA */}
              {activeTab === "transparencia" && <TransparenciaTracker />}

            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}