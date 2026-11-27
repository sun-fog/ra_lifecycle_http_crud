import type { Note } from './types';

const BASE_URL = 'http://localhost:7070';

export async function getNotes(): Promise<Note[]> {
  const response = await fetch(`${BASE_URL}/notes`);
  if (!response.ok) {
    throw new Error(`Не удалось загрузить заметки: ${response.status}`);
  }
  return (await response.json()) as Note[];
}

export async function createNote(content: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: 0, content }),
  });
  if (!response.ok) {
    throw new Error(`Не удалось добавить заметку: ${response.status}`);
  }
}

export async function deleteNote(id: number): Promise<void> {
  const response = await fetch(`${BASE_URL}/notes/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error(`Не удалось удалить заметку: ${response.status}`);
  }
}
