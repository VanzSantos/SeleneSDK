import { useState } from "react";
import { Accordion } from "../../../components/Accordion/Accordion";
import { Badge } from "../../../components/Badge/Badge";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

export function AccordionDemo() {
  const [singleOpen, setSingleOpen] = useState<string[]>(["faq-1"]);
  const [multipleOpen, setMultipleOpen] = useState<string[]>(["notas", "entrega"]);
  const [soloOpen, setSoloOpen] = useState<string[]>([]);

  const [richOpen, setRichOpen] = useState<string[]>([]);

  const richItems = [
    { key: "dados", label: "Dados pessoais", subtitle: "Nome, documento e contato", icon: "user" as const, badge: <Badge variant="success" label="Completo" subtle />, content: <p>Todos os campos obrigatórios foram preenchidos.</p> },
    { key: "preferencias", label: "Preferências", subtitle: "Idioma e notificações", icon: "gear" as const, badge: <Badge variant="warning" label="2 pendentes" subtle />, content: <p>Escolha o idioma e como quer receber os avisos.</p> },
  ];

  const [iconOpen, setIconOpen] = useState<string[]>([]);

  const iconItems = [
    { key: "conta", label: "Minha conta", icon: "user" as const, content: <p>Altere nome, e-mail e senha.</p> },
    { key: "ajustes", label: "Configurações", icon: "gear" as const, content: <p>Escolha idioma, tema e notificações.</p> },
    { key: "ajuda", label: "Ajuda", icon: "info" as const, content: <p>Perguntas frequentes e canais de atendimento.</p> },
  ];

  const faqItems = [
    { key: "faq-1", label: "Como funciona o frete grátis?", content: <p>Pedidos acima de R$ 150 têm frete grátis pra todo o Brasil, calculado automaticamente no carrinho.</p> },
    { key: "faq-2", label: "Posso trocar um produto?", content: <p>Sim, até 30 dias após o recebimento, desde que o produto esteja sem uso e com a etiqueta original.</p> },
    { key: "faq-3", label: "Vocês entregam no exterior?", content: <p>Ainda não — hoje entregamos só dentro do Brasil.</p>, disabled: true },
  ];

  const detalhesItems = [
    { key: "notas", label: "Notas da versão", content: <p>v2.4.0 — correção de bugs no checkout e melhorias de performance no carregamento de imagens.</p> },
    { key: "entrega", label: "Prazo de entrega", content: <p>Regiões metropolitanas: 2 a 5 dias úteis. Demais regiões: 5 a 12 dias úteis.</p> },
    { key: "garantia", label: "Garantia", content: <p>12 meses de garantia do fabricante contra defeitos, mais 90 dias de garantia legal.</p> },
  ];

  const soloItem = [
    { key: "detalhes-tecnicos", label: "Ver detalhes técnicos", content: <p>Processador X, 8GB RAM, 256GB de armazenamento, tela de 6.1" OLED.</p> },
  ];

  return (
    <div className={styles.cards}>
      <DemoCard title={"mode=\"single\""} description="Abrir um fecha os outros. item disabled.">
        <Accordion items={faqItems} openKeys={singleOpen} onChange={setSingleOpen} mode="single" />
      </DemoCard>

      <DemoCard title={"mode=\"multiple\""} description="Padrão — vários abertos ao mesmo tempo.">
        <Accordion items={detalhesItems} openKeys={multipleOpen} onChange={setMultipleOpen} />
      </DemoCard>

      <DemoCard title="Com ícone" description="Linha simples: ícone e título.">
        <Accordion items={iconItems} openKeys={iconOpen} onChange={setIconOpen} />
      </DemoCard>

      <DemoCard title="Ícone, subtítulo e status" description="Opcionais por item.">
        <Accordion items={richItems} openKeys={richOpen} onChange={setRichOpen} />
      </DemoCard>

      <DemoCard title="Item único" description="Collapsible — mesmo componente, array de 1.">
        <Accordion items={soloItem} openKeys={soloOpen} onChange={setSoloOpen} />
      </DemoCard>
    </div>
  );
}
