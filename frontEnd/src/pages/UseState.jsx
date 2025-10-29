import React, { useEffect, useState } from 'react'

const UseState = () => {
    // variable , function //innitilization
    const [count,setcount]  = useState(0)
    const [name, setName] = useState('')

   // function displaycount(){
       // setcount(count + 1)
    //}
   
    // useeffect : side eefect
    useEffect(() => (
        console.log('button clicked')
    ), [count]) //[]dependency array

  return (
    <div>
      <h6>{name}</h6>


  <p>count clicked :{count} times</p> 
  <button onClick={() => setcount(count + 1)}>click this button</button>
  <br>
  </br> 

  {/* e ; event*/}
  <input type= "text" placeholder='weite your name'onChange={(e)=>  setName(e.target.value)} />
    </div>
  )
}

export default UseState
