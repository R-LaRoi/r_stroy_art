"use client";

import { useState } from "react";
import LoaderPage from "./src/loader/loadingPage";
import NavBar from "./src/nav/nav";
import Hero from "./src/mainBody/hero";
export default function Home() {
  const [navActive, setNavActive] = useState(false);
  const showNavMenu = () => setNavActive(true);

  return (
    <div className="bg-white">
      <LoaderPage />
      <NavBar navActive={navActive} setNavActive={setNavActive} showNavMenu={showNavMenu} />
      <Hero />
    </div>

  );
}