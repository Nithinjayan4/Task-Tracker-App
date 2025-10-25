import React from 'react'


const AddTaskForm = ({ onAdd }) => {
    const [text, setText] = React.useState('')
    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd(text);
        setText('');
    }
  return (
    <form onSubmit={handleSubmit} className='task-form'>
        <input
            type="text"
            placeholder='Add Task'
            value={text}
            onChange={(e) => setText(e.target.value)}
        />
         <button type="submit">Add</button>
  


    </form>
    
  )
}

export default AddTaskForm