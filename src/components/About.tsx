import { Skills } from "./Skills"
import { Timeline } from "./Timeline"

export const About = () => {
    return (
        <section id="about" className="mt-20">
            <div className="container">
                {/* Title */}
                <div>
                    <h2 className=" text-2xl">About Me</h2>
                    <p className="mt-2 ">I'm a highly skilled full-stack engineer
                        with more than 8 years of experience in building web applications.
                        On this page,you can learn more about my knowledge
                        stack and my previous work experience.
                    </p>
                </div>

                {/* wrapper */}
                <div className="dark:border-zinc-800  border-zinc-200  border rounded-[8px] py-4 px-6 mt-10">
                    <Skills />
                    <Timeline />
                </div>
            </div>
        </section>
    )
}
