import styles from "./ItemList.module.css";

export default function ItemList({ itens, onAtualizar, onRemover }) {
  return (
    <ul className={styles.list}>
      {itens.map((item, index) => (
        <li className={styles.item} key={index}>
          <span>{item}</span>
          <div className={styles.actions}>
            <button type="button" onClick={() => onAtualizar(index)}>
              Atualizar
            </button>
            <button type="button" onClick={() => onRemover(index)}>
              Remover
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

