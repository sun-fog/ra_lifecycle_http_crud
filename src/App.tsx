import { useCallback, useEffect, useState } from 'react';
import type { Note } from './types';
import { getNotes, createNote, deleteNote } from './api';
import NotesList from './components/NotesList';
import NotesForm from './components/NotesForm';

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadNotes = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getNotes();
      setNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка загрузки');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const handleAdd = async (content: string) => {
    try {
      await createNote(content);
      await loadNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка добавления');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteNote(id);
      await loadNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка удаления');
    }
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Notes</h1>
        <button
          className="app__refresh"
          type="button"
          aria-label="Обновить"
          onClick={loadNotes}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M20 12a8 8 0 1 1-2.34-5.66"
              fill="none"
              stroke="#4caf50"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M18 2v5h-5"
              fill="none"
              stroke="#4caf50"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </header>

      {loading && <div className="app__status">Загрузка…</div>}
      {error && <div className="app__status app__status_error">{error}</div>}
      {!loading && !error && notes.length === 0 && (
        <div className="app__status">Заметок пока нет — добавьте первую</div>
      )}

      <NotesList notes={notes} onDelete={handleDelete} />
      <NotesForm onSubmit={handleAdd} />
    </div>
  );
}
