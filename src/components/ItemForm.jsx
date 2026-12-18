import styles from "./ItemForm.module.css";

export default function ItemForm({
  novoItem,
  onChangeNovoItem,
  indiceEdicao,
  onAdicionar,
  onSalvar,
}) {
  return (
    <div className={styles.form}>
      <input
        className={styles.input}
        type="text"
        value={novoItem}
        onChange={(e) => onChangeNovoItem(e.target.value)}
        placeholder="Digite um item"
      />

      {indiceEdicao === null ? (
        <button className={styles.button} type="button" onClick={onAdicionar}>
          Adicionar
        </button>
      ) : (
        <button className={styles.button} type="button" onClick={onSalvar}>
          Salvar
        </button>
      )}
    </div>
  );
}
