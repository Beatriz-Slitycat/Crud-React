import { ADICIONAR_ITEM, ATUALIZAR_ITEM, REMOVER_ITEM } from "./itensActions";

const estadoInicial = {
  itens: [],
};

export default function itensReducer(state = estadoInicial, action) {
  switch (action.type) {
    case ADICIONAR_ITEM:
      return {
        ...state,
        itens: [...state.itens, action.payload],
      };

    case ATUALIZAR_ITEM: {
      const { index, novoValor } = action.payload;
      return {
        ...state,
        itens: state.itens.map((item, i) => (i === index ? novoValor : item)),
      };
    }

    case REMOVER_ITEM:
      return {
        ...state,
        itens: state.itens.filter((_, i) => i !== action.payload),
      };

    default:
      return state;
  }
}
