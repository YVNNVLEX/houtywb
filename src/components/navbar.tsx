import {Icon} from './icons/heart.tsx'

export const Navbar = () => {
  return (
    <nav className='w-full flex items-center justify-between p-4'>
        <ul className='flex items-center gap-8'>
            <li>A propos</li>
            <li>Nos Editions</li>
            <li className='flex bg-pink-600 text-white px-4 py-2 rounded-lg items-center gap-2'>
                <Icon size={24} color="#ffffff" />
                <span>Rejoindre l'aventure</span>
            </li>
        </ul>
    </nav>
  )
}
