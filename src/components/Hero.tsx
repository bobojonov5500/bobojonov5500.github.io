
import hero from "../assets/hero-img.png"
import { heroBtns, heroItems } from "../constants/data"



export const Hero = () => {
    return (
        <section className="pt-24">
            <div className="container">

                <div className="w-full flex flex-col sm:flex-row  items-center justify-center ">
                    <div className="sm:w-1/2  w-full">
                        <p className="text-emerald-600 dark:text-emerald-600 font-medium text-xl">Hi, I'm Asad Bobojonov
                        </p>
                        <h2 className="sm:text-4xl my-3 text-[25px]">
                            Full Stack Developer & Creative Problem Solver
                        </h2>
                        <p className="sm:text-[18px] text-[15px]">
                            Passionate full stack developer with 2+ years of experience building scalable web applications.

                        </p>
                    </div>

                    <div className="sm:w-1/2  w-full flex justify-center mt-8 sm:m-0">
                        <img className="w-[300px] h-[300px] object-cover rounded-full" src={hero} alt="hero-image" />
                    </div>
                </div>

                <div className="flex items-center sm:divide-x sm:divide-zinc-700  justify-between w-[85%] flex-wrap gap-3  my-10">
                    {heroItems.map((item) => (
                        <div className="flex items-center sm:pr-2.5 p-0 gap-3" key={item.id}>

                            <div className="dark:bg-zinc-900 bg-zinc-100/80 p-2 rounded-xl ">
                                {<item.icon />}
                            </div>
                            <div >
                                <p className="font-extrabold">{item.subtitle}</p>
                                <p >{item.text}</p>
                            </div>
                        </div>
                    ))}

                </div>

                <div className="flex gap-4 select-none flex-wrap">
                    {heroBtns.map((item) => (
                        <button
                            onClick={() => {
                                window.location.href = `${item.link}`
                            }}
                            key={item.id}
                            className="
      w-full   sm:w-fit                    
      relative overflow-hidden
      flex items-center gap-2
      justify-center
      border border-zinc-200 rounded-sm
      px-4 py-2
      cursor-pointer
      active:scale-95
      transition duration-150

      before:content-['']
      before:absolute
      before:top-0 before:left-0
      before:w-full before:h-0
      before:bg-emerald-600
      before:transition-all before:duration-300
      hover:before:h-full
                        
      hover:text-white
    "
                        >
                            <span className="relative z-10">
                                <item.icon />
                            </span>
                            <span className="relative z-10">{item.label}</span>
                        </button>
                    ))}

                </div>
            </div>

        </section>
    )
}
