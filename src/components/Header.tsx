import { RiCloseLine, RiMenuLine } from '@remixicon/react'
import { navItems, socialLink } from '../constants/data'
import { useState } from 'react'
import { ToggleTheme } from './ToggleTheme'

export const Header = () => {
    const [isOpen, setisOpen] = useState(false)

    const handleMobileLinkClick = () => {
        setisOpen(!isOpen)
    }
    return (
        <header>

            <div className='container'>
                <div className='bg-zinc-100/80  rounded-full dark:bg-zinc-900 dark:border-zinc-800  border-zinc-200  border py-3 px-4 flex my-3 items-center justify-between '>
                    {/* social media links */}
                    <div className='flex  gap-2 '>
                        {socialLink.map((item) => (
                            <a key={item.id} href="">{<item.icon />}</a>
                        ))}
                    </div>

                    {/* mobile menu */}
                    {


                        <ul className={`absolute space-y-1  transition-all duration-200  ease-in-out transform origin-top-right bg-[#E4E4E6]  sm:hidden  rounded-xl px-4 py-2 text-[20px]   right-[16px]  top-[10%] ${isOpen
                            ? 'opacity-100 scale-100 translate-y-0 visible'
                            : 'opacity-0 scale-85 -translate-y-2 invisible pointer-events-none'}
                    `}>
                            {navItems.map((item) => (
                                <li key={item.id}>
                                    <a className='font-medium duration-200 hover:text-emerald-600 transition-colors' href={item.href}>{item.label}</a>
                                </li>
                            ))}
                        </ul>
                    }

                    <ul className='gap-3  hidden sm:flex'>
                        {navItems.map((item) => (
                            <li key={item.id}><a className='hover:text-emerald-600 transition-colors  font-medium' href={item.href}>{item.label}</a></li>
                        ))}
                    </ul>


                    <div className='flex items-center gap-2'>

                        <ToggleTheme />
                        {
                            !isOpen ? <button className='sm:hidden' onClick={handleMobileLinkClick}><RiMenuLine /></button> : <button className='sm:hidden' onClick={handleMobileLinkClick}><RiCloseLine /></button>
                        }


                    </div>

                </div>
            </div>
        </header>
    )
}
