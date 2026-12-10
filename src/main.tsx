import App from "./App";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import BucketListPage from "./pages/BucketListPage";
import TripDetailsPage from "./pages/TripDetailsPage";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/bucket-list" element={<BucketListPage />} />
        <Route path="/trips/:tripId" element={<TripDetailsPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
