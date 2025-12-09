import React, { Component } from 'react'

class Render extends Component {
  //  constructor(){
  //      super();
  //      this.state = {
  //         dep: "CS"
  //      }
  //     }
  render() {
    // First time render method is called when componet is made
    // console.log("Render Method", this.state)
    console.log("Render Method", this.prop);
    return (
      <>
        <h2>Render Method | Life Cycle Methods</h2>
        <h3>Hello, {this.props.data} </h3>
        {/* <h3> {this.state.dep} Department </h3>
        <button onClick={() => this.setState({dep: "IT"})}>Update Department</button> */}
      </>
    )
  }
}

export default Render
