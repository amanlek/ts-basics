import { useTodoInput } from '../hooks/useTodoInput';

interface Props {
  onAdd: (text: string) => void;
}



const TodoInput = ({onAdd} : Props) => {

  const {text, setText, handleAdd} = useTodoInput(onAdd);
  return (
    <>
      <input
        type="text"
        value={text}
        placeholder="Enter todo"
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
    </>
  )
}

export default TodoInput
