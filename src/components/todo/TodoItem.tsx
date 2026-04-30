import { useState } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import { Todo } from '@/types';
import { formatDate } from '@/lib/utils';
import clsx from 'clsx';
import styles from './TodoItem.module.css';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleEditSave(): void {
    if (editText.trim()) {
      onEdit(todo.id, editText);
    }
    setEditing(false);
  }

  function handleEditCancel(): void {
    setEditText(todo.text);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>): void {
    if (e.key === 'Enter') handleEditSave();
    if (e.key === 'Escape') handleEditCancel();
  }

  return (
    <li className={clsx(styles.item, todo.completed && styles.completedItem)}>
      <button
        className={clsx(styles.checkbox, todo.completed && styles.checked)}
        onClick={() => onToggle(todo.id)}
        aria-label="Toggle todo"
      >
        {todo.completed && <Check size={13} strokeWidth={3} />}
      </button>

      <div className={styles.content}>
        {editing ? (
          <input
            className={styles.editInput}
            value={editText}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span className={clsx(styles.text, todo.completed && styles.completedText)}>
            {todo.text}
          </span>
        )}
        <div className={styles.meta}>
          <span className={clsx(styles.priority, styles[todo.priority])}>
            {todo.priority}
          </span>
          <span className={styles.date}>{formatDate(todo.createdAt)}</span>
        </div>
      </div>

      <div className={styles.actions}>
        {editing ? (
          <>
            <button className={clsx(styles.actionBtn, styles.saveBtn)} onClick={handleEditSave} aria-label="Save">
              <Check size={16} />
            </button>
            <button className={clsx(styles.actionBtn, styles.cancelBtn)} onClick={handleEditCancel} aria-label="Cancel">
              <X size={16} />
            </button>
          </>
        ) : (
          <>
            <button
              className={clsx(styles.actionBtn, styles.editBtn)}
              onClick={() => setEditing(true)}
              aria-label="Edit"
            >
              <Pencil size={15} />
            </button>
            <button
              className={clsx(styles.actionBtn, styles.deleteBtn)}
              onClick={() => onDelete(todo.id)}
              aria-label="Delete"
            >
              <Trash2 size={15} />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
