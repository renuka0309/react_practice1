import React from "react"
import PadsData from "./Pads"
import  "./Pad.css"
import Pad from "./Pad"

export default function Pads1(){

    const [pads, setPads]=React.useState(PadsData)
    

     const display=pads.map(pad=>(
       <Pad key={pad.id} color={pad.color} on={pad.on}></Pad>
     ))
    

    return (
        <main>
            <div className="pad-container">
              {display}
            </div>
        </main>
    )
}