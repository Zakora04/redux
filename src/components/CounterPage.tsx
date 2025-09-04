// import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { counterSlice } from "./Counterslice";

function Counterpage() {
  const count = useSelector(
    (state: { value: { value: number } }) => state.value.value
  );
  const dispatch = useDispatch();

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => dispatch(counterSlice.actions.increment())}>
        +
      </button>
      <button onClick={() => dispatch(counterSlice.actions.decrement())}>
        -
      </button>
    </div>
  );
}
export default Counterpage;
