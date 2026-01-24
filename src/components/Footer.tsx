import { CurrentTime } from "./CurrentTime"

export const Footer = () => {
    const Current = CurrentTime()

    console.log(Current)
    return (
        <p className="container text-center select-none
         border-t dark:border-zinc-800  border-zinc-200 py-3">  {Current} Keencoding. All Rights Reserved.
        </p>
    )
}
