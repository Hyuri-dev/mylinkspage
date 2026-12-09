import world from '../assets/world.png';

export default function Button({ title, alternativeText, link }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        //display: 'flex',
        //alignItems: 'center',
        //justifyContent: 'center',
        gap: '12px',
        width: '100%',
        minHeight: '32px',
        padding: '12px 16px',
        borderRadius: '12px',
        textDecoration: 'none',
      }}
    >
      <img
        src={world}
        alt={alternativeText || ''}
        style={{ width: '24px', height: '24px', objectFit: 'contain' }}
      />
      <span>{title}</span>
    </a>
  );
}