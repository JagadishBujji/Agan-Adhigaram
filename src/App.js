import { ToastContainer } from "react-toastify";
import "./App.css";
import "react-toastify/dist/ReactToastify.min.css";

import Router from "./routes";
import StagingBanner from "./components/StagingBanner";
function App() {
  return (
    <div>
      <Router />
      <ToastContainer />
      <StagingBanner />
    </div>
  );
}

export default App;
