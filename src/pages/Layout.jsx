// Layout.js
import { Outlet, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Layout() {
  return (
    <div>
     
     <div><Header /></div>
      
      <hr />

      {/* This is where nested routes render */}
      <Outlet />


      <div><Footer /></div>
    </div>
  );
}
