import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
// font-awesome.min.css, animate.css, themify-icons.css and flaticon.css were
// all removed — the six glyphs they existed for are inline SVG now
// (components/Icon/Icon.tsx), which dropped ~650 KB of webfont payload.
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./sass/style.scss";
import "react-toastify/dist/ReactToastify.css";

import { ToastContainer } from "react-toastify";
import AllRoute from "./main-component/router";
import ErrorBoundary from "./ErrorBoundary";
import useScrollEngine from "./components/useScrollEngine/useScrollEngine";

const App: React.FC = () => {
  // Lenis + GSAP on a single ticker. See useScrollEngine for why.
  useScrollEngine();

  return (
    <div className="App lenis" id="scroll">
      <ErrorBoundary>
        <>
          <AllRoute />
          <ToastContainer position="top-right" autoClose={3000} />
        </>
      </ErrorBoundary>
    </div>
  );
};

export default App;
