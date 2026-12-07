import ProfileCard from "@/components/ProfileCard"
import '@/index.css'

function Introduction() {
    return (
        <div className="mb-10 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 flex-col items-start gap-5">
                <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
                    Hello, I'm Jacob!
                </h1>
                <p className="text-lg text-white">
                    Junior Web Developer with experience in building web applications, integrating APIs, and developing user interfaces. Currently expanding my skills toward full-stack development.
                </p>
                <div>
                    <p className="mb-2 text-sm text-[#c7c7d1]">Currently focused on</p>
                    <div className="flex flex-wrap gap-2">
                        {["C#", "React", "Full-stack development"].map((skill) => (
                            <span
                                key={skill}
                                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-[#c7c7d1]"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
                <a
                    href="#about"
                    className="text-sm font-semibold text-[#8b5cf6] transition-colors hover:text-[#a78bfa]"
                >
                    More about me <span aria-hidden="true">→</span>
                </a>
            </div>
            <ProfileCard className="self-center sm:self-auto" />
        </div>
    )
}

export default Introduction