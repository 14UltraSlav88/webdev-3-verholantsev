import { useState } from 'react'
import './App.css'

function App() {
  const [movieName, setMovieName] = useState("")

  return (
    <>
      <h1 className="title">Негры в пене</h1>
      <input type="text" value={movieName} onChange={(e)=> setMovieName(e.target.value)
      } />
      <label htmlFor="janr" className="">Жанры</label><br />
      <select name="жанры" id="" className="janr">
        <option>Боевик</option>
        <option>Драма</option>
        <option>Гарем</option>
        <option>Букакке</option>
        <option>Гонзо</option>
      </select>
      <hr />
      <div>
        <label htmlFor="Оценка">Оценка</label><br />
        <input type="range" id="Оценка" name="Оценка" min="0" max="10" />
        
      </div>
      <hr />
      <div className="textarea">
      <label htmlFor="text" className="text">Накалякай мнение:</label><br /> 
      <input type="text" maxLength="500" className="textarea" /><br />
      <button className="submit">Отправить</button>
      </div>
      <hr />
      <div className="time">
      <label htmlFor="start">Времечко:</label><br />

      </div>
    </>
  )
}

export default App
