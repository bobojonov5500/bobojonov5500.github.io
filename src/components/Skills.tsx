import { aboutItems } from "../constants/data"

export const Skills = () => {
    return (
        <div>
            <div>
                <h3 className="font-bold mb-1.5">Skills</h3>
                <p>Here are the frameworks,libaries,services and runtimes
                    i have experience with.This is not a complete list i'm constantly
                    going new skills.and hence it can be a little bit outdated.</p>
            </div>
            <div className="flex flex-wrap gap-3 mt-4">
                {aboutItems.map((item) => (
                    <div className="flex items-center gap-2" key={item.id}>
                        <img width={25} src={item.icon} alt="#icon" />
                        <p>{item.label}</p>
                    </div>
                ))}
            </div>

            {/* wrapper */}
            <div></div>
        </div>
    )
}
