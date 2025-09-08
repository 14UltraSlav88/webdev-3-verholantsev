import { useState } from 'react'
import {nanoid} from 'nanoid'
import './App.css'

function App() {
  const [string, setString] = useState("")
  const [movieName, setMovieName] = useState("")

const categories = {
  boevik: "Боевик",
  drama: "Драма",
  harem: "Гарем",
  Bukakke: "Букакке",
  Gonzo: "Гонзо",
}

const [category, setCategory] = useState(Object.entries(categories)[0][0])

const handleChange = (e) => {
  setString(e.target.value)
}

  const handleAdd = () => {
    const negr_v_pene = {
      name: string,
      id: nanoid(),
      date: new Date(),
      ready: false,
      category: category
    }
    setNegr_v_pene((val) => [negr_v_pene, ...val])
    console.log(negr_v_pene)
  }

  const handleCatChange = (e) => {
    setCategory(e.target.value)
  }

  return (
    <>
      <input type="text" value={movieName} onChange={(e)=> setMovieName(e.target.value)} />
      <br />
      <label htmlFor="categories" className="">Жанры</label><br />
      <div className='negr_v_pene-list'>
        {negr_v_pene.map((el) => (
          <div>
            <input className='negr_v_pene-ready' type="checkbox" checked={el.ready}/>
            <span className='span-name'>{el.name}</span>
            <span className='span-cat'>{categories[el.category]}</span>
            <span className='span-date'>{el.date.toISOString()}</span>
          </div>
        ))}
      </div>
      <hr />
      <div>
        <label htmlFor="Оценка">Оценка</label><br />
        <input type="range" id="Оценка" name="Оценка" min="0" max="10" />
        
      </div>
      <hr />
      <div className="textarea">
      <label htmlFor="text" className="text">Накалякай мнение:</label><br /> 
      <input type="text" maxLength="500" className="textarea" /><br />
      
      </div>
      <hr />
      <div className="time">
      <label htmlFor="start">Времечко:</label><br />
      <button onClick={handleAdd}>Отправить</button>
      </div>
    </>
  )
}

export default App
