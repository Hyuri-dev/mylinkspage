import './App.css'
import Button from './components/button'
import Perfil from './components/Perfil'

const LINKS = [
  {
    id:1,
    title: "link 1",
    link: "https://www.google.com"
  }
]

function App() {

  return (
    <>
    <main>
        <Perfil user="Hyuridev" name={"Jefferson Páez"}/>
    </main>

      <section>
        {LINKS.map((item) => (
          <Button
            key={item.id}
            title={item.title}
            link={item.link}
            alternativeText={""}
          />
        ))}

      </section>
    </>
  )
}

export default App
