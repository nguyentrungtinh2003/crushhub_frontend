import "./App.css";
import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom"; // Import Navigate
import Home from "./Pages/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <ToastContainer />
      <div className="App">
        <Router>
          <div>
            {/* Use Routes instead of Route in React Router v6 */}
            <Routes>
              {/* Home route */}
              <Route path="/" element={<Home />} />
            </Routes>
          </div>
        </Router>
      </div>
    </>
  );
}

export default App;
