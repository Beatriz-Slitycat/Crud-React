import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { adicionarItem, atualizarItem, removerItem } from "./store/itensActions";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";
import styles from "./app.module.css";

export default function App() {
  const dispatch = useDispatch();
  const itens = useSelector((state) => state.itens.itens);

  const [novoItem, setNovoItem] = useState("");
  const [indiceEdicao, setIndiceEdicao] = useState(null);

  function handleAdicionarItem() {
    if (novoItem.trim() === "") return;
    dispatch(adicionarItem(novoItem.trim()));
    setNovoItem("");
  }

  function iniciarAtualizacao(index) {
    setNovoItem(itens[index]);
    setIndiceEdicao(index);
  }

  function handleSalvarItem() {
    if (indiceEdicao === null || novoItem.trim() === "") return;
    dispatch(atualizarItem(indiceEdicao, novoItem.trim()));
    setNovoItem("");
    setIndiceEdicao(null);
  }

  function handleRemoverItem(index) {
    dispatch(removerItem(index));
    if (indiceEdicao === index) {
      setIndiceEdicao(null);
      setNovoItem("");
    }
  }

  return (
    <main className={styles.container}>
      <h2>Controle de Itens</h2>

      <ItemForm
        novoItem={novoItem}
        onChangeNovoItem={setNovoItem}
        indiceEdicao={indiceEdicao}
        onAdicionar={handleAdicionarItem}
        onSalvar={handleSalvarItem}
      />

      <ItemList
        itens={itens}
        onAtualizar={iniciarAtualizacao}
        onRemover={handleRemoverItem}
      />
    </main>
  );
}
