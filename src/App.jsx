import React, { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')
const submithandler = (e)=>{
 e.preventDefault(e)
  console.log("form submit by",title);
  settitle('')
  
}

  return (
    <div>
      <form onSubmit={(e)=>{
        submithandler(e)
      }}
      >
      <input type="text"placeholder='Type here !' 
      value={title}
       onChange={(e)=>{
        settitle(e.target.value);
       }}
      />
      <button>Submit</button>
      </form>
    </div>
  )
}

export default App
