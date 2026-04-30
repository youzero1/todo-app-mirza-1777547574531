import { useTodos } from '@/hooks/useTodos';
import TodoInput from '@/components/todo/TodoInput';
import TodoList from '@/components/todo/TodoList';
import TodoFilter from '@/components/todo/TodoFilter';
import TodoStats from '@/components/todo/TodoStats';
import styles from './Home.module.css';

export default function Home() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
    totalCount,
  } = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>My Todos</h1>
          <p className={styles.subtitle}>Stay organized, stay productive</p>
        </header>

        <TodoStats
          total={totalCount}
          active={activeCount}
          completed={completedCount}
        />

        <div className={styles.card}>
          <TodoInput onAdd={addTodo} />

          <TodoFilter
            filter={filter}
            onFilterChange={setFilter}
            onClearCompleted={clearCompleted}
            completedCount={completedCount}
          />

          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </div>
      </div>
    </div>
  );
}
