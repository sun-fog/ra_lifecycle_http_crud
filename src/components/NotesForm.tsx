import { FormEvent, useState } from 'react';

type NotesFormProps = {
  onSubmit: (content: string) => void;
};

export default function NotesForm({ onSubmit }: NotesFormProps) {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!content.trim()) {
      setError('Заметка не может быть пустой');
      return;
    }

    setError('');
    onSubmit(content.trim());
    setContent('');
  };

  return (
    <form className="notes-form" onSubmit={handleSubmit}>
      <label className="notes-form__label" htmlFor="new-note">
        New Note
      </label>
      <textarea
        id="new-note"
        className="notes-form__textarea"
        value={content}
        placeholder="Введите текст заметки"
        onChange={(event) => {
          setContent(event.target.value);
          if (error) setError('');
        }}
      />
      {error && <div className="notes-form__error">{error}</div>}
      <button className="notes-form__submit" type="submit" aria-label="Добавить">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            d="M4 12h14M12 5l7 7-7 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </form>
  );
}
