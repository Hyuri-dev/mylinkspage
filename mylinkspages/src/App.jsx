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
    <main className='mx-auto flex min-h-screen w-full max-w-120 flex-col items-center px-4 pt-8 pb-12'>
        <Perfil user="Hyuridev" name={"Jefferson Páez"}/>

      <section className='mt-6 flex w-full flex-col gap-3'>
        {LINKS.map((item) => (
          <Button
          key={item.id}
            title={item.title}
            link={item.link}
            alternativeText={""}
          />
        ))}

      </section>

      <footer>
        <p className='mt-auto pt-8 text-center text-sm opacity-75'>Developed with ♥ for Hyuridev</p>
      </footer>
          </main>
    </>
  )
}

export default App
