import React, { useRef } from 'react';

import './NewTodo.css';

interface newtodoPropType {
    input : (text: string) => void
};

const NewTodo: React.FC<newtodoPropType> = (props : newtodoPropType) => {

    const todoTextRef = useRef<HTMLInputElement>(null);
    const onTodoSubmitHandler = (event: React.FormEvent) => {
        event.preventDefault();
        const enteredText = todoTextRef.current!.value;
        props.input(enteredText);
    };
    
    return <form onSubmit={onTodoSubmitHandler}>
        <div>
            <label htmlFor='todo-text'>Todo Text</label>
            <span><input type='text' id= 'todo-text' ref={todoTextRef}></input></span>
            <button type="submit">Add To do</button>
        </div>
    </form>;
};

export default NewTodo;