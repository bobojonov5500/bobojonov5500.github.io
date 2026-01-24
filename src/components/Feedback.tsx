import { Rating } from "react-simple-star-rating"
import { statsItems, testimonialsItems } from "../constants/data"
import { useState } from "react"

export const Feedback = () => {
    const [rating, setRating] = useState<number>(0)

    // Catch Rating value
    const handleRating = (rate: number) => {
        setRating(rate)

        // other logic
    }
    // Optinal callback functions
    const onPointerEnter = () => console.log('Enter')
    const onPointerLeave = () => console.log('Leave')
    const onPointerMove = (value: number, index: number) => console.log(value, index)
    return (

        <section >
            <div className="container my-20">

                <div className="my-10 space-y-3">
                    <h3 className="text-2xl">Testimonials</h3>
                    <p>
                        Real feedback from real projects.
                    </p>

                </div>

                {/* cards */}
                <div className="grid select-none  grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {
                        testimonialsItems.map((item) => (
                            <div className="bg-zinc-100/80 border transition-transform duration-300 hover:scale-[1.03] hover:shadow-xl dark:bg-zinc-900 dark:border-zinc-800  border-zinc-200 flex flex-col justify-between gap-7 p-6 rounded-[10px]" key={item.id}>
                                <p>{item.text}</p>
                                <div className="flex justify-between flex-wrap  items-center">
                                    <span className="font-semibold">{item.name}</span>
                                    <div className=" [&_svg]:inline-block [&_svg]:w-auto [&_svg]:h-auto">

                                        <Rating
                                            size={18}
                                            onClick={handleRating}
                                            onPointerEnter={onPointerEnter}
                                            onPointerLeave={onPointerLeave}
                                            onPointerMove={onPointerMove}
                                            initialValue={rating}
                                        /* Available Props */
                                        />
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>



                <div className="flex items-center my-12 justify-between  max-w-[95%] sm:max-w-[75%] mx-auto ">
                    {
                        statsItems.map((item) => (
                            <div className="text-center" key={item.id}>
                                <h3 className="text-2xl sm:text-3xl md:text-4xl">{item.value}</h3>
                                <p>{item.text}</p>
                            </div>
                        ))
                    }
                </div>
            </div>
        </section>
    )
}
