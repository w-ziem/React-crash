import React from 'react'

const App = () => {

  const name = 'John';
  const names = ['Brad', 'Mary', 'Joe', 'Sara'];
  const loggedIn = true;


  return (
    <>
    <div style={{ color: 'red' }} className='text-5xl'>Hello {name} </div>
    <ul>
      {names.map((name, index) => (
        <li key={index}>{name}</li>
      ))}
    </ul>
    {loggedIn && <h1>Hello Member!</h1>}
  
  </>
  )
}

export default App
