import React from "react";
import ReactDOM from "react-dom/client";

const parent = React.createElement(
  "div",
  { className: "parent" },
  [
    React.createElement(
      "div",
      { className: "child1" },
      [
        React.createElement("h1", { id: "heading1" }, "Hello Namste React 🚀! from React"),
        React.createElement("h2", { id: "head2" }, "Hello World! from React")
      ]
    ),
    React.createElement(
      "div",
      { className: "child2" },
      [
        React.createElement("h1", { id: "child2_heading1" }, "Hello World! from Parcel"),
        React.createElement("h2", { id: "child2_head2" }, "Hello World! from React")
      ]
    )
  ]
);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);