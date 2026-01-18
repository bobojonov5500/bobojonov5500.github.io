import { RiMoonLine, RiSunLine } from '@remixicon/react'
import { useEffect, useState } from 'react'

export const ToggleTheme = () => {
    const [isDark, setisDark] = useState(false)


    useEffect(() => {
        const savedTheme = localStorage.getItem('theme')
        const dark = savedTheme === 'dark'
        setisDark(dark)
        document.documentElement.classList.toggle('dark', dark)

    }, [])

    
    const handleChangeTheme = () => {
        const newTheme = !isDark
        setisDark(newTheme)
        document.documentElement.classList.toggle('dark', newTheme)

        localStorage.setItem('theme', newTheme ? 'dark' : 'light')
    }
    return (
        <div className='flex items-center'> <button onClick={handleChangeTheme} className='cursor-pointer' >

            {!isDark ? <RiMoonLine className='' /> : <RiSunLine />}
        </button >
        </div>
    )
}
