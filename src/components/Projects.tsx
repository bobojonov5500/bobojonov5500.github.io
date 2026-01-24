import { RiExternalLinkFill, RiGithubLine } from "@remixicon/react"
import { projectsItems } from "../constants/data"

export const Projects = () => {
    return (
        <section id="projects" className='my-12'>
            <div className="container">
                {/* title */}
                <div className="space-y-4">
                    <h3 className="text-2xl">Projects</h3>
                    <p className="sm:w-[70%] w-full">Explore a selection of my recent work, showcasing innovative
                        solutions and creative implementations across various technologies.
                    </p>
                </div>

                {/* wrapper */}

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {projectsItems.map((item) => (
                        <div
                            key={item.id}
                            className="w-full md:max-w-[280px]  h-[430px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-sm shadow-md overflow-hidden transition-transform duration-300 hover:scale-[1.03] hover:shadow-xl"
                        >

                            <div className="relative   w-full h-[180px] overflow-hidden">
                                <img
                                    className="w-full h-full  object-cover transition-transform duration-700 ease-linear hover:scale-110"
                                    src={item.img}
                                    alt={item.title}
                                />
                                <div className="absolute  inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent">
                                </div>
                                <div className="flex hover:bg-black/60 transition opacity-0 hover:opacity-100  absolute inset-0 items-center  justify-center gap-4">
                                    <a href="http://github.com" target="_blank">
                                        <RiGithubLine className="bg-zinc-700 text-white hover:bg-zinc-900 transition size-10 rounded-full p-2" />
                                    </a>
                                    <a href="http://  " target="_blank">
                                        <RiExternalLinkFill className="bg-emerald-600 text-white  hover:bg-emerald-900 transition size-10 rounded-full p-2" />
                                    </a>
                                </div>
                            </div>


                            <div className="p-4">
                                <h2 className="text-lg leading-normal font-semibold">{item.title}</h2>

                                <p className="max-h-[50px] overflow-hidden transition-all duration-500 ease-in-out hover:max-h-[200px]">
                                    {item.text}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-4">
                                    {item.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1 text-xs font-medium border border-zinc-300 dark:border-emerald-600 rounded-full bg-emerald-900/10 text-emerald-500"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
