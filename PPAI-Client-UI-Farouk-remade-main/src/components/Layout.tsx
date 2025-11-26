import { Outlet } from "react-router-dom";
import Dashboard from "./Dashboard";

const Layout = () => {
  return (
    <div style={{ display: "flex" }}>
      <Dashboard />
      <div style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
