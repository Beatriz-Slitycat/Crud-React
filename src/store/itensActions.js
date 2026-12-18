export const ADICIONAR_ITEM = "itens/adicionar";
export const ATUALIZAR_ITEM = "itens/atualizar";
export const REMOVER_ITEM = "itens/remover";

export function adicionarItem(item) {
  return { type: ADICIONAR_ITEM, payload: item };
}

export function atualizarItem(index, novoValor) {
  return { type: ATUALIZAR_ITEM, payload: { index, novoValor } };
}

export function removerItem(index) {
  return { type: REMOVER_ITEM, payload: index };
}
