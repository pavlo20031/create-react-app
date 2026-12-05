import './App.css'

const name = "Pavlo"
const image = "https://th.bing.com/th/id/R.cf013b28e70926291b003ef0ef7bef89?rik=473qvSiDwI779A&pid=ImgRaw&r=0"
const desc = "schpic"
const site = {
  name: 'Google',
  url: 'https://www.google.com/',
}
const num1 = 1;
const num2 = 67;
const sum = num1 + num2;
const colors = ["Червоний", "Синій", "Зелений"];

function App() {
  return (
    <>
      <h1>{name}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img src={image} alt={desc} />
      <a href={site.url} target="_blank">{site.name}</a>
      <p>{sum}</p>
      <ul>
        {colors.map((item,idx) => {
          return (
            <li key={idx}>
              <p>{item}</p>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export default App
