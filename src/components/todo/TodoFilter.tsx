import { FilterType } from '@/types';
import clsx from 'clsx';
import styles from './TodoFilter.module.css';

type TodoFilterProps = {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
  completedCount: number;
};

const FILTERS: FilterType[] = ['all', 'active', 'completed'];

export default function TodoFilter({
  filter,
  onFilterChange,
  onClearCompleted,
  completedCount,
}: TodoFilterProps) {
  return (
    <div className={styles.bar}>
      <div className={styles.filters}>
        {FILTERS.map((f) => (
          <button
            key={f}
            className={clsx(styles.filterBtn, filter === f && styles.active)}
            onClick={() => onFilterChange(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button className={styles.clearBtn} onClick={onClearCompleted}>
          Clear completed ({completedCount})
        </button>
      )}
    </div>
  );
}
