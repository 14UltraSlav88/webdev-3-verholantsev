import { useState } from 'react'
import { nanoid } from 'nanoid'
import './App.css'

function App() {
  const [string, setString] = useState("")
  const [movieName, setMovieName] = useState("")
  const [negr_v_pene, setNegr_V_Pene] = useState([])
  const [text, setText] = useState("")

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

  const handleNameChange = (e) => {
    setMovieName(e.target.value)
  }

  const handleAdd = () => {
    const negr_v_pene = {
      name: movieName,
      id: nanoid(),
      date: new Date(),
      ready: false,
      category: category,
      description: string,
      // Comment: text
    }
    setNegr_V_Pene((val) => [negr_v_pene, ...val])
    console.log(negr_v_pene)
  }

  const handleCatChange = (e) => {
    setCategory(e.target.value)
  }

  return (
    <>
      <div className="movieName">
        <input onChange={handleNameChange} value={movieName} type="text" />
      </div>
      <br />
      <label htmlFor="categories" className="">Жанры</label><br />
      <select name="category" id="category-select">
        <option value="boevik" className="boevik">Боевик</option>
        <option value="drama" className="drama">Драма</option>
        <option value="harem" className="harem">Гарем</option>
        <option value="Bukakke" className="Bukakke">Букакке</option>
        <option value="Gonzo" className="Gonzo">Гонзо</option>

      </select>

      <hr />
      <div>
        <label htmlFor="Оценка">Оценка</label><br />
        <input type="range" id="Оценка" name="Оценка" min="0" max="10" />

      </div>
      <hr />
      <div className="text">
          <textarea onChange={handleChange} value={string} rows="5" cols="33"/>
        </div>
      <hr />
      <button onClick={handleAdd}>Отправить</button>
      <div className='negr_v_pene-list'>
        {negr_v_pene.map((el) => (
          <div className='vivod'>
            <span className='span-name'>{el.name}</span>
            <span className='span-cat'>{categories[el.category]}</span>
            <span className='span-date'>{el.date.toISOString()}</span>
            <span className='span-text'>{el.description}</span>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
