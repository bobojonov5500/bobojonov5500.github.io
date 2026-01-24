import { RiGithubFill, RiLinkedinBoxFill, RiMailFill, RiTelegramFill, } from "@remixicon/react"
import { SiLeetcode } from "react-icons/si"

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
                            <li><a className="hover:text-emerald-600 transition  " href="https://github.com/bobojonov5500" target="_blank" rel="noopener noreferrer"><RiGithubFill /></a></li>
                            <li><a className="hover:text-emerald-600  transition " href="https://www.linkedin.com/in/asad-bobojonov-3686a0365/" target="_blank" rel="noopener noreferrer"><RiLinkedinBoxFill /></a></li>
                            <li><a className="hover:text-emerald-600 transition " href="https://t.me/bobojonov_5500_1" target="_blank" rel="noopener noreferrer"><RiTelegramFill /></a></li>
                            <li><a className="hover:text-emerald-600 transition " href="https://leetcode.com/u/bobojonov5500/" target="_blank" rel="noopener noreferrer"><SiLeetcode /></a></li>
                            <li><a className="hover:text-emerald-600 transition " href="mailto:bobojonov4664304@gmail.com?subject=Hello&body=How%20are%20you?" target="_blank" rel="noopener noreferrer"><RiMailFill /></a></li>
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
