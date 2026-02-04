import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Logo(){
  return <h1> 🌴 Far Away </h1>
}


function Form (){

  // const [inputValue, setInputValue] = useState('')

  const itemId = useRef(0)
  const inputValue = useRef('')
  const quantityRef = useRef(null)
  const [items, setItems] = useState([])

  function itemRemover(e){
    const key = e.target.value
    setItems(items.filter(item => item.id !== parseInt(key)))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newItem = {
      id: itemId.current,
      name: inputValue.current.value,
      quantity: quantityRef.current.value
    }

    itemId.current += 1
    setItems([...items, newItem])
  }

  return (
    <form onSubmit={(e) => handleSubmit(e)}>
      <input type="text" placeholder="Enter your name" ref={inputValue} />
      <button type="submit" >Submit</button>
      <QuantityDropDown ref={quantityRef}/>
      <Items items={items} itemRemover={itemRemover}/>
    </form>
  )

}

function Items({items, itemRemover}) {

  return (
    <ul className="list">
      {items.map( (item) => (
        <li key={item.id}>{item.name} - {item.quantity}
         <button type="button" value={item.id} onClick={itemRemover}>❌</button>
        </li>
      ))}
    </ul>
  )
}

function QuantityDropDown({ref}){
  return (
    <select ref={ref}>
      <option value="1">1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
      <option value="5">5</option>
    </select>
  )
}

function App() {
  return (
    <div className="app">
      <Logo />
      <Form />
    </div>
  )
}

export default App
