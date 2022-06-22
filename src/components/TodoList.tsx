import React from 'react';

import './TodoList.css';

interface TodoListTypes {
   items: {id: string, text: string}[],
   deleteHandler: (itemText: string) => void
};

const TodoList: React.FC<TodoListTypes> = props => {

    return <ul>
        {
            props.items.map((todo) => { 
            return <div>
                    <li key={todo.id}><span>{todo.text}</span>
                        <button onClick={props.deleteHandler.bind(null, todo.text)}>Delete</button>
                    </li>
                    
                    
                </div>
            })
        }
    </ul>;
};

export default TodoList;