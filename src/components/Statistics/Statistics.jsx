
import style from "../Statistics/Statistics.module.css"

function Statistics({ title, stats }) {
  return (
    <section className={style.statistics}>
      
      {/* если title есть → показываем */}
      {title && <h2 className={style.title}>{title}</h2>}

      <ul className={style.statlist}>
        {stats.map(item => (
          <li key={item.id} className={style.item}>
            <span className={style.label}>{item.label}</span>
            <span className={style.percentage}>{item.percentage}%</span>
          </li>
        ))}
      </ul>

    </section>
  );
}

export default Statistics;