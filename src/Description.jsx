import React, { Component } from "react";

class Description extends Component {
  render() {
    return (
      <p style={{ color: "gray", margin: 0 }}>{this.props.text}</p>
    );
  }
}

export default Description;
