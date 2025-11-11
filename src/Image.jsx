import React from "react";

const Image = ({ url }) => {
  return (
    <img src={url} alt="Card visual" style={{ width: "100px", height: "100px", objectFit: "cover" }}
    />
  );
};

export default Image;
