import Data from './Data'
import './App.css'
import PropComp from './propComp'
import Button from './Button'
import Card from './Card'
import StateComp from './State'
import FormComp from './FormComp'

function App() {
  function handleClick(){
    alert("task completed")
  }
 

  return (
    
      <div>
        <h1>React with typescript</h1>
          <FormComp />
      </div>
      
  )
}

export default App
