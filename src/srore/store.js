import { createStore, combineReducers } from "redux";
import colorReducer from "../reducers/colorReducer";

const rootReducer = combineReducers ({
       co:colorReducer
})

const s = createStore(rootReducer)
export default s;