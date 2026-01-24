import { RiGithubFill, RiLinkedinBoxFill, RiStackOverflowFill, RiTwitterXFill } from "@remixicon/react"

export const Contact = () => {
    return (

        <section id="contact" className="my-15   ">

            <div className="container">
                <div className="flex gap-5  flex-col sm:flex-row justify-between">
                    {/* get in touch  */}
                    <div className="sm:w-[45%] w-full ">
                        <h3 className="font-sans font-bold text-xl">Get In Tech</h3>
                        <p className="my-5">
                            Have a project in mind or just want to say hello? Feel free to reach out and let's create something amazing together.

                        </p>

                        <ul className="flex items-center gap-2">
                            <li><a  className="hover:text-emerald-600 transition  "   href="http://" target="_blank" rel="noopener noreferrer"><RiGithubFill /></a></li>
                            <li><a className="hover:text-emerald-600  transition "   href="http://" target="_blank" rel="noopener noreferrer"><RiLinkedinBoxFill /></a></li>
                            <li><a className="hover:text-emerald-600 transition "  href="http://" target="_blank" rel="noopener noreferrer"><RiTwitterXFill /></a></li>
                            <li><a className="hover:text-emerald-600 transition " href="http://" target="_blank" rel="noopener noreferrer"><RiStackOverflowFill /></a></li>
                        </ul>
                    </div>


                    {/* forms */}
                    <div className="w-full md:w-[55%]">
                        <form className="space-y-3">

                            <div className="flex flex-col md:flex-row gap-3">
                                <div className="w-full">
                                    <label className="sr-only" htmlFor="name">Name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        placeholder="Name"
                                        className="w-full rounded border border-zinc-200 bg-zinc-100/80 px-3 py-2 text-sm transition
                     focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20
                     dark:bg-zinc-900 dark:border-zinc-800"
                                    />
                                </div>

                                <div className="w-full">
                                    <label className="sr-only" htmlFor="email">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="Your Email"
                                        className="w-full rounded border border-zinc-200 bg-zinc-100/80 px-3 py-2 text-sm transition
                     focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20
                     dark:bg-zinc-900 dark:border-zinc-800"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="sr-only" htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    placeholder="Message"
                                    className="
                                    w-full rounded border p-3
                                    text-black dark:text-white
                                    placeholder:text-zinc-500
                                    dark:placeholder:text-zinc-400
                                    bg-zinc-100/80 dark:bg-zinc-900
                                    border-zinc-200 dark:border-zinc-800
                                    focus:border-emerald-600
                                    focus:ring-2 focus:ring-emerald-600/20
                                  "
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full active:scale-90 rounded border border-emerald-600 bg-emerald-600 py-2 text-sm font-medium text-white
                 transition hover:bg-emerald-700 active:scale-[0.98]"
                            >
                                Submit
                            </button>

                        </form>
                    </div>

                </div>

            </div>
        </section>
    )
}
