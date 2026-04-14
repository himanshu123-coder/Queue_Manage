import { useState } from 'react'
import './App.css'
import QueueForm from './Components/QueueForm';
import QueueDisplay from './Components/QueueDisplay'; 
function App() {
 const [ queue , setQueue] = useState([]);
  const addToQueue = (customer) => {
    setQueue([...queue,{...customer, id: Date.now() ,
      status: "waiting"
    }]);
  }; 
  const updateStatus = (id , newStatus) =>{ 
   setQueue(queue.map(customer=>
    customer.id === id ? { ...customer, status: newStatus} : customer
   ))
  }; 
  const removeFromQueue = (id) => {
    setQueue(queue.filter(customer=> customer.id !== id))
  }; 
  return (
    <>

    <h1>Queue Managnment</h1>
    <QueueForm  onAdd={addToQueue}/>
     <QueueDisplay queue ={queue}
     onUpdateStatus = {updateStatus}
     onRemove= {removeFromQueue}/>
    </>
  )
}

export default App
