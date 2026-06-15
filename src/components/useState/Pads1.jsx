import React from "react"
import PadsData from "./Pads"
import  "./Pad.css"

export default function Pads1(){

    const [pads, setPads]=React.useState(PadsData)

     const display=pads.map(pad=>(
       <button className="pad" key={pad.id}></button>
     ))
    

    return (
        <main>
            <div className="pad-container">
              {display}
            </div>
        </main>
    )
}