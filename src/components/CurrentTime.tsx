import { useEffect, useState } from "react"

export const CurrentTime = () => {

    const [time, setTime] = useState(new Date().toDateString())

    useEffect(() => {
        const timerId = setInterval(() => {
            setTime(new Date().toDateString())

        }, 1000)

        return () => {
            clearInterval(timerId)
        }
    }, [])


    return time
}
