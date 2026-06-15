import React from "react"
export default function Toggle(){
    const [isLight, setIsLight] = React.useState(true)
    function ToggleLight(){
        setIsLight(!isLight)
    }
    return(
    <>
     <button onClick={ToggleLight}>{isLight?"ON":"OFF"}</button>
    </>
    
)}