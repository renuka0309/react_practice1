import  { Component } from 'react'

export default class LifeCycleMethods extends Component {
    constructor(){
        super();
        this.state={
            count: 0
        }
    }
    increement(){
        this.setState({count: this.state.count + 1})
    }
    componentDidMount(){
        console.log("renders first")
    }
    componentWillUnmount(){
        console.log("unmount")
    }
  render() {
    return (
      <>
        
        <button onClick={this.increement.bind(this)}>click</button>
      </>
    )
  }
}
