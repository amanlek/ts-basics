import { Layout, Typography } from "antd";
// import TaskForm from "./components/TaskForm";
// import TaskList from "./components/TaskList";
// import useTasks from "./Components/useTasks";
import Index from "./Components/TaskManager/Index";

const { Header, Content } = Layout;

function App() {

  return (
    <>
      <Layout style={{ minHeight: "100vh" }}>
      <Header>
        <Typography.Title level={3} style={{ color: "white", margin: 0 }}>
          Task Manager
        </Typography.Title>
      </Header>
      <Content style={{ padding: "40px", flex: 1, maxWidth:800, justifyContent:"center"}}>
        <Index/>
      </Content>
    </Layout>
    </>
  )
}

export default App
