import { configureStore } from "@reduxjs/toolkit";
import slicereducer from "./Counter";
import todoredu from "./TodoSlice";
import colorredu from "./ColorSlice";
import inputredu from "./Input";
import reducer from "./TodoReducer";
import middleware from "./Middileware";

const store = configureStore({
  reducer: {
    counter: slicereducer,
    todo: todoredu,
    color: colorredu,
    input: inputredu,
    reduc: reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(middleware),  
});

export default store;
