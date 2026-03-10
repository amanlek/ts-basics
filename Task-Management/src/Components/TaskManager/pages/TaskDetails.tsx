import { Button } from "antd";
import { Link, useParams } from "react-router-dom";

function TaskDetails() {
  const { id } = useParams();

  return (
    <div>
      <h2>Task Details</h2>
      <p>Task ID: {id}</p>
      <Link to="/">
  <Button type="primary">Back to Home</Button>
</Link>
    </div>
   
    
  );
}

export default TaskDetails;