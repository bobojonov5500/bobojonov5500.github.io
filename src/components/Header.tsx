import { RiCloseLine, RiMenuLine } from '@remixicon/react'
import { navItems, socialLink } from '../constants/data'
import { useEffect, useRef, useState } from 'react'
import { ToggleTheme } from './ToggleTheme'

export const Header = () => {
    const [isOpen, setisOpen] = useState(false)
    const [theme, setTheme] = useState<"dark" | "light">("dark")
    const menuRef = useRef<HTMLUListElement | null>(null)
    const [IsActive, setIsActive] = useState<number>()



    const handleLinkClick = (id: number) => {
        setIsActive(id)
    }

    //open mobile menu
    const handleMobileLinkClick = () => {
        setisOpen(!isOpen)
    }
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null
        if (savedTheme) {
            setTheme(savedTheme)
        }
    }, [])


    // click outside

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setisOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])


    // resize event
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 640) {
                setisOpen(false)
            }
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])


    return (
        <header className='fixed w-full  z-40  '>

            <div className='container  '>
                <div className='bg-zinc-100/80   rounded-full dark:bg-zinc-900 dark:border-zinc-800  border-zinc-200  border py-3 px-4 flex my-3 items-center justify-between '>
                    {/* social media links */}
                    <div className='flex  gap-2 '>
                        {socialLink.map((item) => (
                            <a className='hover:text-emerald-600 transition' key={item.id} href={item.link}>{<item.icon />}</a>
                        ))}
                    </div>

                    {/* mobile menu */}
                    {


                        <ul ref={menuRef} className={`absolute space-y-1  transition-all duration-200  ease-in-out transform origin-top-right bg-[#E4E4E6]  sm:hidden  rounded-xl px-4 py-2 text-[20px]   right-[16px]  top-full ${isOpen
                            ? 'opacity-100 scale-100 translate-y-0 visible'
                            : 'opacity-0 scale-85 -translate-y-2 invisible pointer-events-none'} ${theme === "dark" ? "dark:bg-zinc-900" : ""}
                    `}>
                            {navItems.map((item) => (
                                <li key={item.id}>
                                    <a onClick={() => handleLinkClick(item.id)} className={`font-medium duration-200 hover:text-emerald-600 transition-colors ${IsActive === item.id ? 'text-emerald-600' : ""}`} href={item.href}>{item.label}</a>
                                </li>
                            ))}
                        </ul>
                    }

                    <ul className='space-x-5 hidden sm:flex'>
                        {navItems.map((item) => (
                            <li key={item.id}><a onClick={() => handleLinkClick(item.id)} className={`hover:text-emerald-600 transition-colors font-medium
                                ${IsActive === item.id ? "text-emerald-600" : ""}
                              `} href={item.href}>{item.label}</a></li>
                        ))}
                    </ul>


                    <div className='flex items-center gap-2'>

                        <ToggleTheme setTheme={setTheme} />
                        {
                            !isOpen ? <button className='sm:hidden' onClick={handleMobileLinkClick}><RiMenuLine /></button> : <button className='sm:hidden' onClick={handleMobileLinkClick}><RiCloseLine /></button>
                        }


                    </div>

                </div>
            </div>
        </header >
    )
}
