import React, { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

const App = () => {

    const [userData, setUserData]=useState([])
    const [index, setIndex]=useState(1)

    async function getData(){
    const response=await axios.get(`https://picsum.photos/v2/list?${index}&limit=15`)
    setUserData(response.data)
    
}

useEffect(function(){
     getData()
},[index])

let printUserData="user data"

if(userData.length>0){
    printUserData=userData.map(function(elem,idx){
        return <div key={idx}> 
        <a href='{elem.download_url}' target='blank'>
            <div className='h-40 w-46 overflow-hidden rounded-xl bg-white mt-5'>
            <img className='h-full obeject-cover' src={elem.download_url} alt="images" />
        </div>
        <h3>{elem.author}</h3>
        </a>
        </div>
    })
}

  return (
    <div className='bg-black h-full p-4 text-white px-15 '>
        <h2 className='bg-white text-black rounded h-10 flex justify-center items-center'> Image Gallery</h2>
        <h2 className='fixed text-4xl'>{index}</h2>
        {/* <button onClick={getData}
        className='py-3 px-4 bg-green-600 rounded active:scale-95 mb-3'>
            get data
        </button> */}
        <div className='flex flex-wrap gap-4'>
            {printUserData}
        </div>

        <div className='flex gap-6 justify-center'>
    <button onClick={()=>{
        if(index>1){
         setIndex(index-1)
        }
       
    }} 
    className='bg-amber-600 rounded active:scale-95 text-white py-2 px-4'>
        prev
        </button>
    <button onClick={()=>{
        setIndex(index+1)
    }}
    className='bg-amber-600 rounded active:scale-95 text-white py-2 px-4'>
        next
        </button>
</div>
    </div>
  )
}

export default App