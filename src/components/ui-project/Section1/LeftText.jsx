import { Component } from 'react'
import { ArrowUpRight } from 'lucide-react';

export default class LeftText extends Component {
  render() {
    return (
      <div className='h-full flex flex-col justify-between w-1/4'>
        <div className='p-7'>
            <h3 className='text-4xl font-bold mb-5'>Prospective <br /><span>Customer</span><br />Segmentation</h3>
            <p className='text-xl text-gray-600'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. repudiandae veniam officiis consequuntur, excepturi non sunt amet 
            </p>
        </div>
        <ArrowUpRight className='m-7 ' size={45}/>
      </div>
    )
  }
}
