import {Component} from 'react'
import Section1 from './Section1/Section1'
import Section2 from './Section2/Section2'


 const users=[
    {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      Tag: 'Satisfied'
    },
    {
       img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      Tag: 'Underserved'
    },
    {
       img:'https://images.unsplash.com/photo-1561730918-065d8d1783a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDd8fHxlbnwwfHx8fHw%3D',
      intro:'',
      Tag: 'Underbanked'
    }
  ]
export default class App extends Component {

 
  render() {
    return (
      <div>
         <Section1 users={users}/>
         <Section2 />
      </div>
    )
  }
}
