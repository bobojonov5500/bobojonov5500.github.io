import { RiMoonLine, RiSunLine } from '@remixicon/react'
import { useEffect, useState } from 'react'

type ToggleThemeProps = {
    setTheme: React.Dispatch<React.SetStateAction<'dark' | 'light'>>
}

export const ToggleTheme = ({ setTheme }: ToggleThemeProps) => {
    const [isDark, setisDark] = useState(false)


    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') as 'dark' | 'light'
        const dark = savedTheme === 'dark'
        setisDark(dark)
        document.documentElement.classList.toggle('dark', dark)
        setTheme(savedTheme)
    }, [setTheme])


    const handleChangeTheme = () => {
        const newTheme = !isDark
        setisDark(newTheme)
        document.documentElement.classList.toggle('dark', newTheme)

        localStorage.setItem('theme', newTheme ? 'dark' : 'light')
        setTheme(newTheme ? "dark" : "light")
    }
    return (
        <div className='flex items-center'>
            <button onClick={handleChangeTheme} className='cursor-pointer' >
                {!isDark ? <RiMoonLine className='' /> : <RiSunLine className='hover:rotate-[67deg] hover:text-amber-300 transition-all duration-300' />}
            </button >
        </div>
    )
}
