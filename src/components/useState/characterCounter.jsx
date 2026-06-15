import React from "react"
export default function CharCounter(){
    const [count, setCount] = React.useState(0)
     function KeyUpp(){
        setCount(event.target.value.length)
     }
     
    return(
        <>
          <input onChange={KeyUpp}></input>
          <button>{count}</button>
        </>
    )
}