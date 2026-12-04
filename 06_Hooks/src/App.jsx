import React from 'react'

const App = () => {

  const btnClicked = () => {
    console.log('Click the button')
  }
  return (
    <>
      <div>
        <h1>Hello Guys</h1>
        <button onClick={btnClicked}>Change User</button>
      </div>      
    </>
  )
}

export default App;
