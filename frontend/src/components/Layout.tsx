import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="md:mx-36">
      <Navbar />
      <main className="pt-12">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}