import React from "react"
export default function Ternary(){

    const [isGoingOut, setIsGoingOut] = React.useState(false)
    function changeMind(){
        setIsGoingOut(prev=>!prev)
    }
    return(
     <>
       <h1>Is it likely to rain today?</h1>
       <button onClick={changeMind}>{isGoingOut?"yes":"no"}</button>
     </>
    )
}