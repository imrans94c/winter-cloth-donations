import React from "react";
import Navbar from "../Components/Header/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer/Footer";

const HomeLayout = () => {
  return (
    <div>
      <Navbar></Navbar>
      <div>
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default HomeLayout;
