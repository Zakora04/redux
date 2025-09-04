// import React from "react";
import { useSelector, useDispatch } from "react-redux";
// import { increment, decrement } from "./counterSlice";
import { increment, decrement } from "./counterSlice";

function Counter() {
  const count = useSelector(
    (state: { counter: { value: number } }) => state.counter.value
  );
  const dispatch = useDispatch();

  return (
    <div className="bg-amber-700 w-70 h-79 ">
      <div>
        <h1>{count}</h1>
        <button onClick={() => dispatch(increment())} > + </button>
        <button onClick={() => dispatch(decrement())}> - </button>
      </div>
    </div>
  );
}

export default Counter;
