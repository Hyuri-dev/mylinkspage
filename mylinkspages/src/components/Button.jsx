import world from '../assets/world.png';

export default function Button({ title, alternativeText, link }) {
  return (

    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className='flex min-h-13 w-full items-center justify-center gap-3 rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-3 text-white transition-transform hover:scale-[1.02] hover:bg-neutral-800'
    >
      <img
        src={world}
        alt={alternativeText || ''}
        className='h-6 w-6 shrink-0 object-contain'
      />
      <span>{title}</span>
    </a>
  );
}