import { Layout, Typography } from "antd";
import { Link, Route, Routes } from "react-router-dom";
import Index from "./Components/TaskManager/Index";
import TaskDetails from "./Components/TaskManager/pages/TaskDetails";
import Settings from "./Components/TaskManager/pages/Settings";
import Dashboard from "./Components/TaskManager/pages/Dashboard";
import Stats from "./Components/TaskManager/pages/Stats";

const { Header, Content } = Layout;

function App() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Typography.Title level={3} style={{ color: "white", margin: 0 }}>
          Task Manager
        </Typography.Title>
        <Link to="/" style={{ color: "white" }}>
          Home
        </Link>
        <Link to="/dashboard" style={{ color: "white" }}>
          Dashboard
        </Link>
        <Link to="/settings" style={{ color: "white" }}>
          Settings
        </Link>
      </Header>

      <Content style={{ padding: "40px", flex: 1 }}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />}>
            <Route path="stats" element={<Stats />} />
          </Route>
          <Route path="/settings" element={<Settings />} />
        
          <Route path="/task/:id" element={<TaskDetails />} />
        </Routes>
      </Content>
    </Layout>
  );
}

export default App;
