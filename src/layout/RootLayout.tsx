import { Outlet } from "react-router-dom";
import { Sidebar } from "../components//Sidebar";
import Header from "../components/Header";
import { MiniPlayer } from "../components/MiniPlayer";

export default function RootLayout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">
        <Header />
        <Outlet />
      </div>
      <MiniPlayer />
    </div>
  );
}
