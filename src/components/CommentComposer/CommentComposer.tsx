import { Textarea } from "../Textarea/Textarea";
import { Button } from "../Button/Button";
import styles from "./CommentComposer.module.css";

export type CommentComposerLimitMode = "block" | "warn";

export interface CommentComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  placeholder?: string;
  /** Nome acessível do campo (o placeholder não é rótulo). */
  accessibleLabel?: string;
  submitLabel?: string;
  onAttachImage?: () => void;
  onMarkImportant?: () => void;
  disabled?: boolean;
  maxLength?: number;
  showCharacterCount?: boolean;
  limitMode?: CommentComposerLimitMode;
}

export function CommentComposer({
  value,
  onChange,
  onSubmit,
  placeholder = "Ex.: liguei para o cliente e agendei a visita",
  accessibleLabel = "Comentário",
  submitLabel = "Publicar comentário",
  onAttachImage,
  onMarkImportant,
  disabled = false,
  maxLength,
  showCharacterCount = false,
  limitMode = "block",
}: CommentComposerProps) {
  const overLimit = limitMode === "warn" && maxLength !== undefined && value.length > maxLength;
  const canSubmit = value.trim().length > 0 && !disabled && !overLimit;

  return (
    <div className={styles.composer}>
      <Textarea
        value={value}
        onChange={onChange}
        accessibleLabel={accessibleLabel}
        placeholder={placeholder}
        rows={3}
        resizable={false}
        state={disabled ? "disabled" : overLimit ? "error" : "default"}
        maxLength={maxLength}
        enforceMaxLength={limitMode === "block"}
        showCharacterCount={showCharacterCount}
        helperText={overLimit ? `Limite de ${maxLength} caracteres excedido.` : undefined}
      />
      <div className={styles.toolbar}>
        <div className={styles.utilities}>
          {onAttachImage && (
            <Button variant="secondary" iconOnly leftIcon="image" accessibleLabel="Anexar imagem" onPress={onAttachImage} state={disabled ? "disabled" : "default"} />
          )}
          {onMarkImportant && (
            <Button variant="secondary" iconOnly leftIcon="warning-circle" accessibleLabel="Marcar como importante" onPress={onMarkImportant} state={disabled ? "disabled" : "default"} />
          )}
        </div>
        <Button
          variant="primary"
          label={submitLabel}
          onPress={() => onSubmit(value)}
          state={canSubmit ? "default" : "disabled"}
        />
      </div>
    </div>
  );
}
