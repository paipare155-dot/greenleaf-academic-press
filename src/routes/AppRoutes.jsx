import { Routes, Route } from "react-router-dom";

import Layout from "../components/layout/Layout";

import Home from "../pages/Home";
import About from "../pages/About";
import Books from "../pages/Books";
import Publish from "../pages/Publish";
import Services from "../pages/Services";
import Contact from "../pages/Contact";

function AppRoutes() {
  return (
    <Routes>

      <Route element={<Layout />}>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/books" element={<Books />} />

        <Route path="/publish" element={<Publish />} />

        <Route path="/services" element={<Services />} />

        <Route path="/contact" element={<Contact />} />

      </Route>

    </Routes>
  );
}

export default AppRoutes;