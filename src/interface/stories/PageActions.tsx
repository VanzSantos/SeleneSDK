import { FeedbackButton } from "./FeedbackButton";
import type { Status } from "./pageStatus";
import { ValidationButton } from "./ValidationButton";
import detail from "./StoryDetail.module.css";

/* Botões de toda página do site: Validar (só em Validação) e Dar feedback. No computador ficam
   na coluna da direita; no celular, sem a coluna, o PageHeader os mostra no corpo (mobile). */
export function PageActions({ id, title, status, mobile }: { id: string; title: string; status?: Status; mobile?: boolean }) {
  return (
    <div className={mobile ? `${detail.feedback} ${detail.mobileActions}` : detail.feedback}>
      {status === "validation" && <ValidationButton title={title} />}
      <FeedbackButton title={title} storyId={id} />
    </div>
  );
}
