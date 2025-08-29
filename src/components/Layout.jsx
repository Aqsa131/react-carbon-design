import React from 'react';
import { Outlet } from 'react-router-dom';
import SideBarRouter from './SideNavBar';

const Layout = () => {
  return (
    // <div>
    //     <SideBarRouter/>
    //   <main>
    //     <Outlet /> 
    //   </main>
    // </div>
    // <div className="site-container flex justify-around">
    //   <div className="sidebar">
    //     <h1>Left Container</h1>
    //   </div>
    //   <div className="main">
    //     <h1>Right Container</h1>
    //     <h1>Right Container</h1>
    //     <h1>Right Container</h1>
    //     <h1>Right Container</h1>
    //     <h1>Right Container</h1>
    //     <h1>Right Container</h1>
    //   </div>
    // </div>
     <div className="site-container grid grid-col-[400 800]">
      <div className="sidebar">
        <h1>Left Container</h1>
      </div>
      <div className="main">
        <h1>Right Container</h1>
        <h1>Right Container</h1>
        <h1>Right Container</h1>
        <h1>Right Container</h1>
        <h1>Right Container</h1>
        <h1>Right Container</h1>
      </div>
    </div>
  );
};

export default Layout;