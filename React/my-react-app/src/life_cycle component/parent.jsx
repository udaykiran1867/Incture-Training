import React, { Component } from "react";

class ParentComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      variable: 0,
    };
    console.log("Constructor is called");
  }

  componentDidMount() {
    console.log("componentDidMount() called ...");
    this.var = setInterval(() => {
      this.setState({ variable: this.state.variable + 1 });
    }, 1000);
  }

  componentWillUnmount() {
    console.log("componentWillUnmount() called");
    clearInterval(this.var);
  }

  render() {
    return (
      <div>
        <h3>Variable: {this.state.variable}</h3>
      </div>
    );
  }
}

export default ParentComponent;
