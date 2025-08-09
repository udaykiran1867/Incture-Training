import React, { Component } from "react";
import ParentComponent from "./parent";

class LifeCycleFourth extends Component {
  constructor() {
    super();
    console.log("Created");
    this.state = {
      showvariable: true,
      variable: 0,
    };
  }

  static getDerivedStateFromProps(props, state) {
    console.log("static method is called");
    return null;
  }

  shouldComponentUpdate(nextProps, nextState) {
    console.log("update method is called");
    return true;
  }

  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log("snapshot method is called");
    return null;
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    console.log("componentDidUpdate method is called");
  }

  toggleVariable = () => {
    this.setState({ showvariable: !this.state.showvariable });
  };

  incrementVariable = () => {
    if(variable===5)
    this.setState({ variable: this.state.variable + 1 });
  };

  componentDidMount() {
    console.log("componentDidMount() called ...");
  }

  render() {
    console.log("render is called");
    return (
      <div>
        <h1>App Component</h1>
        <h2>Variable: {this.state.variable}</h2>
        <button onClick={this.incrementVariable}>Increment</button>
        <button onClick={this.toggleVariable}>Toggle</button>
        {this.state.showvariable && <ParentComponent />}
      </div>
    );
  }
}

export default LifeCycleFourth;
