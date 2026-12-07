import planteraImage from '@/assets/projects/plantera.jpg'
import portfolio from '@/assets/projects/my-portfolio.png'

const projects = [
    {
        image: planteraImage,
        title: 'Plantera',
        year: '',
        description:
            'Plantera: Web-Based Horticulture Guide and Gardening Supplies in Bataan. A web-based platform designed to cater to the diverse needs of gardening enthusiasts in Bataan. It includes a horticulture guide with tips for novice and experienced gardeners, along with a shop module for suppliers and customers.',
        technologies: ['HTML', 'CSS', 'PHP', 'JavaScript', 'Bootstrap'],
        websiteUrl: '',
        sourceUrl: '',
    },
    {
        image: portfolio,
        title: 'My Portfolio',
        year: '',
        description:
            'A responsive portfolio highlighting my web development projects, experience, skills, and certifications.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'daisyUI'],
        websiteUrl: '',
        sourceUrl: '',
    },
];

function Projects() {
    return(
        <section className="mb-10" aria-labelledby="projects-heading">
            <h2 id="projects-heading" className="mb-5 text-xl font-bold text-white">
                Projects
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {projects.map((project) => (
                    <article
                        key={project.title}
                        className="card overflow-hidden border border-white/10 bg-white/5 shadow-sm"
                    >
                        <figure className="bg-white/5">
                            <img
                                src={project.image}
                                alt={`${project.title} project preview`}
                                className="h-44 w-full object-cover"
                            />
                        </figure>

                        <div className="card-body gap-3 p-4">
                            <div>
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="card-title text-lg text-white font-display">
                                        {project.title}
                                    </h3>
                                    {project.year && (
                                        <span className="shrink-0 text-sm text-white/60">
                                            {project.year}
                                        </span>
                                    )}
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-white/70">
                                    {project.description}
                                </p>
                            </div>

                            {project.technologies.length > 0 && (
                                <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                                    {project.technologies.map((technology) => (
                                        <li
                                            key={technology}
                                            className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80"
                                        >
                                            {technology}
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {(project.websiteUrl || project.sourceUrl) && (
                                <div className="card-actions">
                                    {project.websiteUrl && (
                                        <a
                                            href={project.websiteUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn btn-sm"
                                        >
                                            Website
                                        </a>
                                    )}
                                    {project.sourceUrl && (
                                        <a
                                            href={project.sourceUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn btn-sm"
                                        >
                                            Source
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Projects