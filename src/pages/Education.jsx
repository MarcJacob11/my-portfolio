import bpsuLogo from '@/assets/bpsu.jpg'
import '@/index.css'

function Education() {
    return(
        <>
            <div className="mb-10">
                <p className='text-white font-bold text-xl mb-5 font-display'>Education</p>

                <div className='flex flex-col gap-5'>
                    <div className='flex items-start gap-3'>
                        <div className='flex-none'>
                            <img src={bpsuLogo} alt='Bataan Peninsula State University' className='h-14 w-14 rounded-2xl object-cover sm:h-16 sm:w-16'/>
                        </div>
                        <div className='min-w-0 flex-1'>
                            <div className='mb-2 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3'>
                                <p className='min-w-0 break-words text-left text-base text-white font-display'>
                                    Bataan Peninsula State University
                                </p>
                                <p className='shrink-0 text-left text-sm text-white/70 sm:text-right sm:text-base'>
                                    2020 - 2024
                                </p>
                            </div>
                            <div>
                                <p className='break-words text-left text-sm text-[#c7c7d1]'>
                                    Bachelor of Science in Information Technology Major in Network and Web Application
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Education