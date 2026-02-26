import "./App.css";
import Profile from "./components/Profile";

function App() {
  return (
    <div>
      <Profile id={1} name="Aman" email="amanlek@gmail.com" age={21} />
      <Profile id={2} name="Rahul" email="amanlek2@gmail.com" />
    </div>
  );
}

export default App;
