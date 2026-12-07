import LogoLoop from '@/components/LogoLoop';
import htmlLogo from '@/assets/html.svg';
import cssLogo from '@/assets/css.svg';
import javascriptLogo from '@/assets/javascript.svg';
import csharpLogo from '@/assets/csharp.svg';
import phpLogo from '@/assets/php.png';
import blazorLogo from '@/assets/blazor.svg';
import reactLogo from '@/assets/react.svg';
import bootstrapLogo from '@/assets/bootstrap.svg';
import tailwindLogo from '@/assets/tailwindcss.svg';
import mysqlLogo from '@/assets/mysql.svg';
import bitbucketLogo from '@/assets/bitbucket.svg';
import githubLogo from '@/assets/github.svg';
import visualStudioLogo from '@/assets/visualstudio.svg';
import vscodeLogo from '@/assets/vscode.svg';
import '@/index.css'

const skills = [
    {src: htmlLogo, title: 'HTML', scale: 1.55},
    {src: cssLogo, title: 'CSS', scale: 1.55},
    {src: javascriptLogo, title: 'JavaScript', scale: 1.3},
    {src: csharpLogo, title: 'C#', scale: 1.35},
    {src: phpLogo, title: 'PHP', scale: 1.8},
    {src: blazorLogo, title: 'Blazor'},
    {src: reactLogo, title: 'React'},
    {src: bootstrapLogo, title: 'Bootstrap', scale: 1.35},
    {src: tailwindLogo, title: 'Tailwind'},
];

const tools = [
    {src: mysqlLogo, title: 'MySQL', scale: 1.8},
    {src: bitbucketLogo, title: 'Bitbucket'},
    {src: githubLogo, title: 'GitHub'},
    {src: visualStudioLogo, title: 'Visual Studio'},
    {src: vscodeLogo, title: 'VS Code'},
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