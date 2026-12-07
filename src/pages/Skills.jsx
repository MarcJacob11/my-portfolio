import LogoLoop from '@/components/LogoLoop';
import '@/index.css'

const skills = [
    {src: '/src/assets/html.svg', title: 'HTML', scale: 1.55},
    {src: '/src/assets/css.svg', title: 'CSS', scale: 1.55},
    {src: '/src/assets/javascript.svg', title: 'JavaScript', scale: 1.3},
    {src: '/src/assets/csharp.svg', title: 'C#', scale: 1.35},
    {src: '/src/assets/php.png', title: 'PHP', scale: 1.8},
    {src: '/src/assets/blazor.svg', title: 'Blazor'},
    {src: '/src/assets/react.svg', title: 'React'},
    {src: '/src/assets/bootstrap.svg', title: 'Bootstrap', scale: 1.35},
    {src: '/src/assets/tailwindcss.svg', title: 'Tailwind'},
];

const tools = [
    {src: '/src/assets/mysql.svg', title: 'MySQL', scale: 1.8},
    {src: '/src/assets/bitbucket.svg', title: 'Bitbucket'},
    {src: '/src/assets/github.svg', title: 'GitHub'},
    {src: '/src/assets/visualstudio.svg', title: 'Visual Studio'},
    {src: '/src/assets/vscode.svg', title: 'VS Code'},
];

function Skills() {
    return(
        <>
            <div className="mb-10">
                <p className='text-white font-bold text-xl mb-5 font-display'>Skills and Technologies</p>

                <div className='mb-5 rounded-2xl bg-[#ffffff0f] p-6 shadow-md'>
                    <p className="text-center text-xl font-bold text-white mb-5 font-display">
                        Languages & Frameworks
                    </p>
                    <LogoLoop
                        logos={skills}
                        labels="below"
                        speed={45}
                        direction="left"
                        logoHeight={48}
                        gap={56}
                        hoverSpeed={0}
                        scaleOnHover
                        ariaLabel="Skills and technologies"
                        />
                </div>

                <div className='rounded-2xl bg-[#ffffff0f] p-6 shadow-md'>
                    <p className="text-center text-xl font-bold text-white mb-5 font-display">
                        Database & Tools
                    </p>
                    <LogoLoop
                        logos={tools}
                        labels="below"
                        speed={45}
                        direction="left"
                        logoHeight={48}
                        gap={56}
                        hoverSpeed={0}
                        scaleOnHover
                        ariaLabel="Skills and technologies"
                    />
                </div>
            </div>
        </>
    );
}

export default Skills