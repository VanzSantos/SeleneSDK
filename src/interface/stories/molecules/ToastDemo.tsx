import { Button } from "../../../components/Button/Button";
import { ToastProvider, useToast } from "../../../components/Toast/ToastProvider";
import styles from "../Demo.module.css";
import { DemoCard } from "../DemoCard";

function ToastTriggers() {
  const { toast } = useToast();

  return (
    <div className={styles.cards}>
      <DemoCard
        title="Os 4 intents"
        code={`const { toast } = useToast();

toast({ intent: "info", message: "Sua sessão expira em 5 minutos." });
toast({ intent: "success", message: "Item salvo com sucesso." });
toast({ intent: "warning", message: "Sua senha expira em 3 dias." });
toast({ intent: "error", message: "Não foi possível salvar. Tente novamente." });`}
      >
        <div className={styles.row}>
          <Button variant="secondary" label="info" onPress={() => toast({ intent: "info", message: "Sua sessão expira em 5 minutos." })} />
          <Button variant="secondary" label="success" onPress={() => toast({ intent: "success", message: "Item salvo com sucesso." })} />
          <Button variant="secondary" label="warning" onPress={() => toast({ intent: "warning", message: "Sua senha expira em 3 dias." })} />
          <Button variant="secondary" label="error" onPress={() => toast({ intent: "error", message: "Não foi possível salvar. Tente novamente." })} />
        </div>
      </DemoCard>

      <DemoCard
        title="Com ação secundária"
        code={`toast({
  intent: "success",
  message: "Item excluído.",
  actionLabel: "Desfazer",
  onAction: () => toast({ intent: "info", message: "Exclusão desfeita." }),
});`}
      >
        <Button variant="secondary" label="Excluir item (com Desfazer)" onPress={() =>
            toast({
              intent: "success",
              message: "Item excluído.",
              actionLabel: "Desfazer",
              onAction: () => toast({ intent: "info", message: "Exclusão desfeita." }),
            })
          } />
      </DemoCard>

      <DemoCard
        title="Fila"
        code={`for (let i = 1; i <= 5; i++) {
  toast({ intent: "info", message: \`Notificação \${i} de 5\` });
}`}
        description="Máx. 3 visíveis — dispara 5 de uma vez.">
        <Button variant="secondary" label="Disparar 5 toasts" onPress={() => {
          for (let i = 1; i <= 5; i++) {
            toast({ intent: "info", message: `Notificação ${i} de 5` });
          }
        }} />
      </DemoCard>

      <DemoCard
        title="Sem auto-dispensa"
        code={`toast({ intent: "warning", message: "Fica até fechar manualmente.", duration: 0 });`}
        description="Duration=0.">
        <Button variant="secondary" label="Disparar persistente" onPress={() =>
            toast({ intent: "warning", message: "Fica até fechar manualmente.", duration: 0 })
          } />
      </DemoCard>
    </div>
  );
}

export function ToastDemo() {
  return (
    <ToastProvider>
      <ToastTriggers />
    </ToastProvider>
  );
}
