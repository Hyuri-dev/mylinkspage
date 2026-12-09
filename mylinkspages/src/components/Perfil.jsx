import perfilImg from '../assets/cat-perfil.jpg'

export default function Perfil({user, name }) {

  return (
    <div>
      <img src={perfilImg} alt="Perfil" style={{borderRadius: '100%', objectFit: 'cover'}} width={'120px'} height={'120px'}/>
      <h1 style={{paddingTop: '20px'}}> {user} </h1>
      <h2>{name}</h2>
    </div>
  )
}
