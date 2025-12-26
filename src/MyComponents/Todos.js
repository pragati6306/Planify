import React from 'react'
import {TodoItem} from "./MyComponents/TodoItem";

export const Todos = (props) => {
  return (
    <div classname="container">
      <h3 className="text-center my-3">Todos List</h3>
       {props.todos.map()} => {
        return (
          <div className="container">
            <h3 className="text-center my-3">Todos List</h3>
            {props.todos.map((todo)=>{
              return <TodoItem todo={todo} ondelete={props.ondelete}/>
              
            })}
          </div>
        )

       }
      <TodoItem todo={props.todos[2]}/>

    </div>
  )
}
