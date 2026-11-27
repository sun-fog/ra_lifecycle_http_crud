import type { Note } from '../types';
import NoteCard from './NoteCard';

type NotesListProps = {
  notes: Note[];
  onDelete: (id: number) => void;
};

export default function NotesList({ notes, onDelete }: NotesListProps) {
  return (
    <ul className="notes-list">
      {notes.map((note) => (
        <li className="notes-list__item" key={note.id}>
          <NoteCard note={note} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}
