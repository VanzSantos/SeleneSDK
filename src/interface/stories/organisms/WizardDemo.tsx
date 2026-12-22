import { useState } from "react";
import { Wizard, type WizardProps } from "../../../components/Wizard/Wizard";
import { TextField } from "../../../components/TextField/TextField";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

const STACKED_CODE = `<Wizard
  steps={[
    { label: "Dados pessoais", description: "Nome", content: <TextField label="Nome completo" /> },
    { label: "Contato", description: "E-mail", content: <TextField label="E-mail" /> },
    { label: "Revisão", content: <Resumo /> },
  ]}
  currentStep={passo}
  onStepChange={setPasso}
  onComplete={handleComplete}
  validateStep={validateStep}
  accessibleLabel="Etapas do cadastro"
/>`;

const BARS_CODE = `<Wizard
  steps={[
    { label: "Dados pessoais", description: "Nome", content: <TextField label="Nome completo" /> },
    { label: "Contato", description: "E-mail", content: <TextField label="E-mail" /> },
    { label: "Revisão", content: <Resumo /> },
  ]}
  currentStep={passo}
  onStepChange={setPasso}
  onComplete={handleComplete}
  validateStep={validateStep}
  accessibleLabel="Etapas do cadastro"
  stepperVariant="bars"
  showTitle
  showCount
/>`;

const VERTICAL_CODE = `<Wizard
  steps={[
    {
      label: "Dados pessoais",
      title: "Quem é você?",
      subtitle: "Use o nome que está no documento.", // opcional
      content: <TextField label="Nome completo" />,
    },
    { label: "Contato", title: "Como falamos com você?", content: <TextField label="E-mail" /> },
    { label: "Revisão", title: "Confira os dados", content: <Resumo /> },
  ]}
  currentStep={passo}
  onStepChange={setPasso}
  onComplete={handleComplete}
  validateStep={validateStep}
  accessibleLabel="Etapas do cadastro"
  stepperVariant="vertical"
/>`;

const MINIMAL_CODE = `<Wizard
  steps={[
    {
      label: "Dados pessoais",
      title: "Quem é você?",
      subtitle: "Use o nome que está no documento.", // opcional
      content: <TextField label="Nome completo" />,
    },
    { label: "Contato", title: "Como falamos com você?", content: <TextField label="E-mail" /> },
    { label: "Revisão", title: "Confira os dados", content: <Resumo /> },
  ]}
  currentStep={passo}
  onStepChange={setPasso}
  onComplete={handleComplete}
  validateStep={validateStep}
  accessibleLabel="Etapas do cadastro"
  stepperVariant="minimal"
/>`;

interface ExampleProps extends Pick<WizardProps, "stepperVariant" | "showTitle" | "showCount"> {
  title: string;
  description: string;
  code: string;
  /** Título e subtítulo acima do campo (versões verticais). */
  headings?: boolean;
  maxWidth?: number;
}

/* cada exemplo tem o próprio estado: avançar em um não mexe nos outros */
function Example({ title, description, code, headings = false, maxWidth = 480, ...wizardProps }: ExampleProps) {
  const [passo, setPasso] = useState(0);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [concluido, setConcluido] = useState(false);

  const etapas = [
    {
      label: "Dados pessoais",
      description: "Nome",
      ...(headings && { title: "Quem é você?", subtitle: "Use o nome que está no documento." }),
      content: <TextField label="Nome completo" value={nome} onChange={setNome} helperText="Obrigatório pra avançar." />,
    },
    {
      label: "Contato",
      description: "E-mail",
      ...(headings && { title: "Como falamos com você?" }),
      content: <TextField label="E-mail" value={email} onChange={setEmail} helperText="Precisa conter '@' pra avançar." />,
    },
    {
      label: "Revisão",
      ...(headings && { title: "Confira os dados" }),
      content: (
        <>
          <p>
            <strong>Nome:</strong> {nome || "(vazio)"}
          </p>
          <p>
            <strong>E-mail:</strong> {email || "(vazio)"}
          </p>
        </>
      ),
    },
  ];

  function validateStep(index: number): boolean {
    if (index === 0) return nome.trim().length > 0;
    if (index === 1) return email.includes("@");
    return true;
  }

  return (
    <DemoCard title={title} description={description} code={code}>
      <div style={{ width: "100%", maxWidth }}>
        {concluido ? (
          <p>
            Cadastro concluído. Nome: {nome}, e-mail: {email}
          </p>
        ) : (
          <Wizard
            {...wizardProps}
            steps={etapas}
            currentStep={passo}
            onStepChange={setPasso}
            onComplete={() => setConcluido(true)}
            validateStep={validateStep}
            accessibleLabel={`Etapas do cadastro (${title})`}
          />
        )}
      </div>
    </DemoCard>
  );
}

export function WizardDemo() {
  return (
    <div className={styles.cards}>
      <Example title="Horizontal" description="Não avança sem passar na validação de cada etapa." code={STACKED_CODE} />
      <Example title="Barras com título" description="Título da etapa e contagem abaixo das barras." code={BARS_CODE} stepperVariant="bars" showTitle showCount />
      <Example title="Vertical" description="Etapas na lateral, com título e subtítulo opcionais acima do campo." code={VERTICAL_CODE} stepperVariant="vertical" headings maxWidth={720} />
      <Example title="Vertical minimal" description="Etapas na lateral sem números." code={MINIMAL_CODE} stepperVariant="minimal" headings maxWidth={720} />
    </div>
  );
}
