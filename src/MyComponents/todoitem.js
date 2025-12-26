import React from 'react'

export const TodoItem =({todo, onDelete}) => {
  return(
    <div>
      <h4>{todo.title}</h4>
      <p>{todo.desc}</p>
      <button className="btn btn-sm btn btn-danger" onclick={ ()=>{onDelete}==+>Delete</button>
    
    </div>
  )
}