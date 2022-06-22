import React, {useState} from 'react';

import TodoList from './components/TodoList'
import NewTodo from './components/NewTodo'

 type todosType = {id:string, text: string}[];
const App: React.FC = () => {
  const [todos, setToDos] = useState<todosType>([]);
  
  const todoAddHandler = (itemText : string) => {
    setToDos([...todos, {id:Math.random().toString(), text:itemText}]);
  };

  const deleteTodoHandler = (itemText: string) => {
      setToDos(todos.filter(todo => todo.text !== itemText));
  };
  
  return (
    <div className="App">
      <NewTodo input={todoAddHandler}/>
      <TodoList items={todos} deleteHandler={deleteTodoHandler}></TodoList>
    </div>
  );
}

export default App;
