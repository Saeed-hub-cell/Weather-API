
import { useState } from 'react'
import './App.css'
function App() {
  let [city, setCity] = useState('')
  let [wDetails , setWdetails] =useState()
  let [load , setLoad] =useState(false)

  let getData=(event)=>{ 
    setLoad(true)
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=d9610bd93381dfa0a5a2f7775ad094bd&units=metric`)
    .then((res)=>res.json())
    .then((finalRes)=>{
      console.log(finalRes)
      if(finalRes.cod!=200){
       setWdetails(undefined)
      } else {
        setWdetails(finalRes)
      }
      setLoad(false)
    })
    event.preventDefault()
    setCity('')
  }

  return (
    <>
    <div className='container'>
      <div className='sub-container'>

        <h1>Simple Weather App</h1>
        <form onSubmit={getData}>
           <input type="text" placeholder='City Name' value={city} onChange={(e)=>setCity(e.target.value)}/> <button>Submit</button>
        </form>

        <div className='weatherBox'>
          <img  src="https://media.tenor.com/IfbOs_yh89AAAAAM/loading-buffering.gif" alt="Loading..." id={`${load ? '' : 'img'}`} />
          {wDetails!=undefined ?
           <>
             <h3>{wDetails.name} <span> {wDetails.sys.country}</span></h3>
          <h2>{wDetails.main.temp}</h2>
          <img id='img2' src={`https://api.openweathermap.org/img/w/${wDetails.weather[0].icon}.png`} alt=" Flag" />
          <p> {wDetails.weather[0].description} </p>
           </> : "No City found"

          }
        
        </div>
      </div>
    </div>
    </>
  )
}

export default App
