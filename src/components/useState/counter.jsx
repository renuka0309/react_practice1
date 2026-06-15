import React from "react"
import Count from "./components/useState/Count.jsx"
export default function Counter(){

 const [count, setCount]=React.useState(0);

  function add(){
   setCount(count=>count+1)
}

function sub(){
setCount(count=>count-1)
}

function Reset(){
 setCount(0);
}

  return(
  <>
   <button onClick={add}>+</button>
   <button>{count}</button>
   <button onClick={sub}>-</button>
   <button onClick={Reset}>reset</button>
   <Count number={count}/>
</>)

}