import React, { Component } from "react";
import Title from "./Title";
import Description from "./Description";
import Image from "./Image";

class SimpleCard extends Component {
  render() {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "10px",
          width: "400px",
          backgroundColor: "#fdfdfd",
        }}
      >
        <Image url={this.props.image} />
        <div style={{ marginLeft: "10px" }}>
          <Title text={this.props.title} />
          <Description text={this.props.description} />
        </div>
      </div>
    );
  }
}

export default SimpleCard;
