import nspireLogo from '@/assets/nspire-logo.jpg'
import '@/index.css'

const experiences = [
    {
        id: 'junior-programmer',
        company: 'NSPIRE Software and Technology Solutions Inc.',
        role: 'Junior Programmer',
        period: 'June 2024 – August 2026',
        logo: nspireLogo,
        description: [
            'Collaborated with back-end developers to integrate APIs into the front end, enabling data binding, modular functionality, and seamless business process flow within the system.',
            'Implemented UI components using ASP.NET Blazor and Bootstrap for a responsive and maintainable web interface.',
            'Debugged and tested front-end issues to ensure smooth functionality, system stability, and consistent user experience.',
        ],
    },
    {
        id: 'it-intern',
        company: 'NSPIRE Software and Technology Solutions Inc.',
        role: 'IT Intern',
        period: 'March 2024 – May 2024',
        logo: nspireLogo,
        description: [
            'Assisted in data input and data preparation for internal systems, ensuring accuracy and consistency of records.',
            'Cleaned, edited, and organized Excel datasets to support system integration and reporting workflows.',
            'Performed website testing and quality assurance to identify bugs and usability issues before deployment.',
            'Documented findings and reported issues to supervisors and developers to facilitate timely resolution.'
        ],
    },
]

function WorkExperience() {
    return (
        <section className="mb-10" aria-labelledby="work-experience-heading">
            <h2 id="work-experience-heading" className="font-display mb-5 text-xl font-bold text-white">
                Work Experience
            </h2>

            <div className="flex flex-col gap-5">
                {experiences.map((experience) => (
                    <div key={experience.id}
                        className="collapse collapse-arrow bg-[#ffffff0f]">
                        <input
                            type="radio"
                            name="work-experience-accordion"
                            aria-label={`${experience.role} at ${experience.company}`}
                        />
                        <div className="collapse-title flex min-w-0 items-center gap-3 pr-12">
                            <span className="flex-none">
                                <img
                                    src={experience.logo}
                                    alt=""
                                    className="h-16 w-16 rounded-2xl"
                                />
                            </span>
                            <span className="min-w-0 flex-grow">
                                <span className="mb-2 flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-3">
                                    <span className="min-w-0 break-words text-left text-base text-white font-display">
                                        {experience.company}
                                    </span>
                                    <span className="text-left text-sm text-white/70 sm:shrink-0 sm:text-right">
                                        {experience.period}
                                    </span>
                                </span>
                                <span className="block text-left text-sm text-[#c7c7d1]">
                                    {experience.role}
                                </span>
                            </span>
                        </div>
                        <div className="collapse-content text-sm text-[#c7c7d1]">
                            <ul className="ml-[4.75rem] list-disc space-y-2">
                                {experience.description.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default WorkExperience
