import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Approuter from "./router/Approuter";
const App = () => {
  return (
    <Router>
      <Approuter />
    </Router>
  );
};

export default App;
