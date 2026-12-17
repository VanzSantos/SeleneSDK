import { Avatar } from "../Avatar/Avatar";
import styles from "./CommentNote.module.css";

export interface CommentNoteProps {
  author: { name: string; avatarSrc?: string };
  /** Data já formatada (ex.: "17/12/2026"). */
  date: string;
  /** Horário já formatado (ex.: "14:32"). */
  time: string;
  /** Data/hora ISO, para o atributo datetime do <time> (opcional). */
  datetime?: string;
  text: string;
}

/** Mensagem ou nota já enviada pelo CommentComposer, com autor, data e hora. */
export function CommentNote({ author, date, time, datetime, text }: CommentNoteProps) {
  return (
    <article className={styles.note}>
      <Avatar name={author.name} src={author.avatarSrc} size="small" />
      <div className={styles.body}>
        <header className={styles.header}>
          <strong className={styles.author}>{author.name}</strong>
          <time className={styles.when} dateTime={datetime}>
            {date} às {time}
          </time>
        </header>
        <p className={styles.text}>{text}</p>
      </div>
    </article>
  );
}
