import styles from './TodoStats.module.css';

type TodoStatsProps = {
  total: number;
  active: number;
  completed: number;
};

export default function TodoStats({ total, active, completed }: TodoStatsProps) {
  return (
    <div className={styles.stats}>
      <div className={styles.stat}>
        <span className={styles.value}>{total}</span>
        <span className={styles.label}>Total</span>
      </div>
      <div className={styles.divider} />
      <div className={styles.stat}>
        <span className={styles.value}>{active}</span>
        <span className={styles.label}>Active</span>
      </div>
      <div className={styles.divider} />
      <div className={styles.stat}>
        <span className={styles.value}>{completed}</span>
        <span className={styles.label}>Done</span>
      </div>
    </div>
  );
}
