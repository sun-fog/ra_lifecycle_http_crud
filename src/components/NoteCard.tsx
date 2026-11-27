import type { Note } from '../types';

type NoteCardProps = {
  note: Note;
  onDelete: (id: number) => void;
};

export default function NoteCard({ note, onDelete }: NoteCardProps) {
  return (
    <article className="note-card">
      <button
        className="note-card__delete"
        type="button"
        aria-label={`Удалить заметку ${note.id}`}
        onClick={() => onDelete(note.id)}
      >
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path
            d="M5 5l14 14M19 5L5 19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <p className="note-card__content">{note.content}</p>
    </article>
  );
}
