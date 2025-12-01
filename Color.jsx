import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { changecolor } from "./ColorSlice";
export default function Color() {
  const color = useSelector((state) => state.color.value);
  const dispatch = useDispatch();
  return (
    <div>
      <div style={{ background: color, height: "100px", width: "100px" }}>
        <button onClick={() => dispatch(changecolor("blue"))}>button11</button>
      </div>
      <div style={{ background: color, height: "100px", width: "100px" }}>
        <button onClick={() => dispatch(changecolor("black"))}>
          button222
        </button>
      </div>
      <div style={{ background: color, height: "100px", width: "100px" }}>
        <button onClick={() => dispatch(changecolor("green"))}>button</button>
      </div>
      <div style={{ background: color, height: "100px", width: "100px" }}>
        <button onClick={() => dispatch(changecolor(""))}>clear</button>
      </div>
    </div>
  );
}
