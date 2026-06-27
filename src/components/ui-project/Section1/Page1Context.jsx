
import LeftText from './LeftText'
import RightText from './RightText'

const Page1Context=(props)=>{
  return (
      <div className='py-3 items-center h-[80vh] flex gap-10 px-18'>
        <LeftText />
        <RightText users={props.users}/>
      </div>
    )
}

export default Page1Context 