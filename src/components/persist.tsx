import { configureStore } from "@reduxjs/toolkit";
import { counterSlice } from "./Counterslice";

import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; //uses localstorage

//config for the persist settings
const persistConfig = {
  key: "root", //name of the storage key
  storage, //use localstorage
};

//wrap our reducer with persist settings
const persistedReducer = persistReducer(persistConfig, counterSlice.reducer);

//build our safe box()
export const store = configureStore({
  reducer: {
    value: persistedReducer,
  },
});

//set up persistor for the persist gate
export const persistor = persistStore(store);


