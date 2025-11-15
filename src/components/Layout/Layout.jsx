import { Outlet } from "react-router-dom";
import NavigationBar from "../Navigation/NavigationBar";

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationBar />
      <Outlet />
    </div>
  );
}
