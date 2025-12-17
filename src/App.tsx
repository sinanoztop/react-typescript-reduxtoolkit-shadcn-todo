import { Provider } from "react-redux";
import { store } from "./store";
import TodoList from "./components/shared/TodoList";
import NTodo from "./components/shared/NTodo";

function App() {
  return (
    <Provider store={store}>
      <div className="bg-gray-100 min-h-lvh flex justify-center items-start pt-10">
        <div className="w-full bg-white rounded p-8 shadow max-w-1/2 mx-auto">
          <NTodo />
          <TodoList />
        </div>
      </div>
    </Provider>
  );
}

export default App;
