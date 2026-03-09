import { Typography } from "antd";
import { Outlet, Link } from "react-router-dom";

function Dashboard() {
  return (
    <>
      <Typography.Title level={2}>Dashboard</Typography.Title>

      <div style={{ marginBottom: 20 }}>
        <Link to="stats">Stats</Link>
      </div>

      {/* Nested route renders here */}
      <Outlet />
    </>
  );
}

export default Dashboard;