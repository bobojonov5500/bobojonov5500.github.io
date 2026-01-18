
import hero from "../assets/hero-img.png"

export const Hero = () => {
    return (
        <section className="pt-24">
            <div className="container">

                <div className="w-full flex flex-col sm:flex-row  items-center justify-center ">
                    <div className="sm:w-1/2  w-full">
                        <p className="text-emerald-600 dark:text-emerald-600 font-medium text-xl">Hi, I'm Madison Brown
                        </p>
                        <h2 className="text-4xl my-3">
                            Full Stack Developer & Creative Problem Solver
                        </h2>
                        <p className="text-[18px]">
                            Passionate full stack developer with 8+ years of experience building scalable web applications.

                        </p>
                    </div>

                    <div className="sm:w-1/2  w-full flex justify-center mt-8 sm:m-0">
                        <img className="w-[300px] h-[300px] object-cover rounded-full" src={hero} alt="hero-image" />
                    </div>
                </div>

                <div>

                </div>

                <div></div>
            </div>

        </section>
    )
}
