import perfilImg from '../assets/cat-perfil.jpg'

export default function Perfil({user, name }) {

  return (
    <div className='flex flex-col'>
      <img src={perfilImg} alt="Perfil" className='w-24 h-24 rounded-2xl object-cover object-center'/>
      <h1 className='text-center p-4'> {user} </h1>
      <h2 className='text-gray-300'>{name}</h2>
    </div>
  )
}
