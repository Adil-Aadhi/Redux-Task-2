import {combineReducers,createStore} from  "https://unpkg.com/redux@4.2.1/es/redux.mjs";
import { ColorReducer,CounterReducer } from "./reducer.js";

const rootReducer=combineReducers({
            Counter:CounterReducer,
            Color:ColorReducer
        })

export const store=createStore(rootReducer)