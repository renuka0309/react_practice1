import React from "react"
import  "./Pad.css"
export default function Pad(props){
    const [on, setOn]=React.useState(props.on)
    
    function toggle(){
        setOn(prev=>!prev)
    }
    return(
        <button 
        style={{backgroundColor: props.color}}
        className={on?"on":undefined}
        onClick={toggle}
        ></button>
        
    )
}