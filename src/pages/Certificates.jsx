import cybersecurityCertificate from '@/assets/certificates/it-specialist-cybersecurity.png'
import networkSecurityCertificate from '@/assets/certificates/it-specialist-network-security.png'
import excelCertificate from '@/assets/certificates/microsoft-office-specialist-excel-associate-microsoft-365-apps.png'
import powerpointCertificate from '@/assets/certificates/microsoft-office-specialist-powerpoint-associate-microsoft-365-apps.png'
import wordCertificate from '@/assets/certificates/microsoft-office-specialist-word-associate-microsoft-365-apps.png'
import '@/index.css'

const certificates = [
    {src: cybersecurityCertificate, title: 'IT Specialist - Cybersecurity', org: 'Certiport', date: '06/20/2023', url: 'https://www.credly.com/badges/ffea7b21-5b02-4200-a8cc-29ebda99b3a5/public_url' },
    {src: networkSecurityCertificate, title: 'IT Specialist - Network Security', org: 'Certiport', date: '07/03/2022', url: 'https://www.credly.com/badges/416f00dd-d48c-4d7c-bd12-ecde2b7f5686/public_url' },
    {src: excelCertificate, title: 'MOS: Excel Associate (Microsoft 365 Apps)', org: 'Microsoft', date: '05/22/2024', url: 'https://www.credly.com/badges/032af59d-8165-4a6c-b590-d019fd10e3cc/public_url' },
    {src: powerpointCertificate, title: 'MOS: PowerPoint Associate (Microsoft 365 Apps)', org: 'Microsoft', date: '05/21/2024', url: 'https://www.credly.com/badges/a9ab531f-e638-495f-adff-17fff5b343c5/public_url' },
    {src: wordCertificate, title: 'MOS: Word Associate (Microsoft 365 Apps)', org: 'Microsoft', date: '05/20/2024', url: 'https://www.credly.com/badges/1b2776d5-f468-476b-89d9-2e6d07878fd6/public_url' },
];

function Certificates() {
    return(
        <>
            <div>
                <p className='text-white font-bold text-xl mb-5 font-display'>Certificates</p>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {certificates.map((c) => (
                        <a key={c.title} href={c.url} target='_blank' rel="noopener noreferrer" className="card w-full bg-[#ffffff0f] shadow-sm cursor-pointer">
                            <figure>
                                <img src={c.src} alt={c.title} className="h-36 w-full object-contain py-3"/>
                            </figure>
                            <div className="card-body items-center text-center">
                                <h2 className="card-title font-display">{c.title}</h2>
                                <p className='text-[#c7c7d1]'>{c.org}</p>
                                <p className='text-[#c7c7d1]'>Issued {c.date}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </>
    );
}

export default Certificates