
import RightCardContent from './RightCardContent'

const RightCard=(props)=>{
   return (
      <div id='right' className='h-full overflow-hidden shrink-0 relative w-80'>
        <img className='absolute top-0 left-0 h-full w-full rounded-4xl ' src={props.img} alt="working professional" />
         <RightCardContent id={props.id} tags={props.tag}/>
      </div>
    )
}

export default RightCard 