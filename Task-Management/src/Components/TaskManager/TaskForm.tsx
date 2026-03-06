import {
  Form,
  Button,
  DatePicker,
  AutoComplete,
  Checkbox,
  
  
} from "antd";
import dayjs from "dayjs";

interface Props {
  addTask: (title: string, date: dayjs.Dayjs, important: boolean) => void;
}

interface FormValues {
  task: string;
  date: dayjs.Dayjs;
  important: boolean;
}

const options = [{ value: "Gym" }, { value: "DSA" }, { value: "Riding" }];


const TaskForm = ({ addTask }: Props) => {
  console.log("TaskForm Rendered");

  const [form] = Form.useForm<FormValues>();

  const handleSubmit = (values: FormValues) => {
    console.log(values.date);
    addTask(values.task, values.date, values.important);
    console.log(values.date);
    // Reset form after successful submission
    form.resetFields();
  };

  return (
    <Form form={form} onFinish={handleSubmit}>
      <Form.Item
        label="Task"
        name="task"
        rules={[
          {
            required: true,
            message: "Task is required",
          },
          {
            min: 3,
            message: "Task must be at least 3 characters",
          },
        ]}
      >
        <AutoComplete
          options={options}
          showSearch={{
            filterOption: (inputValue, option) =>
              option!.value.toUpperCase().includes(inputValue.toUpperCase()),
          }}
          placeholder="Enter a task..."
        />
      </Form.Item>
      <Form.Item
        label="Date"
        name="date"
        rules={[{ required: true, message: "Enter Date of Task" }]}
      >
        <DatePicker />
      </Form.Item>
      <Form.Item name="important" valuePropName="checked">
        <Checkbox>Important</Checkbox>
      </Form.Item>

      <Button type="primary" htmlType="submit">
        Add Task
      </Button>
    </Form>
  );
};

export default TaskForm;
