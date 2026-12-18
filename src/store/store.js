import { legacy_createStore as createStore, combineReducers } from "redux";
import itensReducer from "./itensReducer";

const rootReducer = combineReducers({
  itens: itensReducer,
});

export const store = createStore(rootReducer);
