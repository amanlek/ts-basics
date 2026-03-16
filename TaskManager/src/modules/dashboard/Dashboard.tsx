import Header from "./components/Header";
import TaskManager from "../tasks/containers/TaskManager";

/*
SMART COMPONENT

Responsibilities:
• Dashboard layout
• Combine modules
*/

function Dashboard() {

  return (

    <div>

      <Header title="Header" />

      <TaskManager />

    </div>

  );

}

export default Dashboard;