import React, { useState } from 'react'
import './App.css'
import axios from 'axios'
const App = () => {
  const [daata , setDaata] = useState([]);
  const [name , setName] = useState('');
   const [city , setCity] = useState('');
    const [email , setEmail] = useState('');
  let getData = async()=>{
    let api = await fetch('http://localhost:9119/');
    let data = await api.json();
    console.log(data);
    setDaata(data)
    
  }

  let postData = ()=>{
    axios.post('http://localhost:9119/',{
      name,
      city,
      email
    }).then((d)=>{
      console.log(d.data);

    }).catch((error)=>{
      console.log(error);
      
    })
  }
  return (
   <>
    <h1>Connecting Frontend With backend 😉😎</h1>
    <button onClick={()=>getData()}>Sand Req Server</button>
    
     {
      daata.map((item,index)=>{
        return(
        <div key={index}>
          <h3> Name is  := {item.name}</h3>
          <h3> Email is  := {item.email}</h3>
        </div>
        )
      })
     }

     <div className="from-container">
      <input type="text" placeholder='Enter Your Name' value={name} onChange={(e)=>setName(e.target.value)}/>
      <input type="text" placeholder='Enter Your city Name' value={city} onChange={(e)=>setCity(e.target.value)}/>
      <input type="email" placeholder='Enter Your Email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
      <button onClick={()=>postData()}>Post Your Data</button>
     </div>
   </>
  )
}

export default App
