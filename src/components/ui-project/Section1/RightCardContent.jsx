
import { ArrowRight } from 'lucide-react';

const RightCardContent=(props)=>{
   return (
       <div className='absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between'>
         <h2 className='bg-white rounded-full h-10 w-10 flex justify-center items-center text-2xl font-bold'>{props.id+1}</h2>
         <div>
            <p className='text-lg'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi commodi nobis nemo ipsa cupiditate ab.</p>
            <div className='flex justify-between'>
            <button className='bg-blue-600 text-white font-semibold px-7 py-2 rounded-full'>{props.tag}</button>
            <button className='bg-blue-600 text-white font-medium px-4 py-3 rounded-full'>
                <ArrowRight />
            </button>
            </div>
         </div>
      </div>
    )
}

export default RightCardContent 