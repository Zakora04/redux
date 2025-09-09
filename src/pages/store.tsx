import {  configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import todoReducer from "./todoSlice";
import themeReducer from "./themeSlice";
import userReducer from "./userSlice";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";
import { combineReducers } from "@reduxjs/toolkit";

//1. Combine reducers
const rootReducer = combineReducers({
  counter: counterReducer,
  todo: todoReducer,
  theme: themeReducer,
  user: userReducer,
});

//2. Persist config
const persistConfig = {
  key: "root",
  storage,
};

//3. Wrap reducer with persistReducer
const persistedReducer=persistReducer(persistConfig,rootReducer)

//4. Create Store
export const store = configureStore({
  reducer:  persistedReducer
});

//5.Persistor
export const persistor=persistStore(store)

//6.Types
export type RootState=ReturnType<typeof store.getState>
export type AppDispatch=typeof store.dispatch
