import logoSot from "./assets/logo-sot.png";
import logoVspace from "./assets/logo-vspace.png";
import logoSeveninc from "./assets/logo-seveninc.webp";

export default function Experience() {
    const handleInnerScroll = (e) => {
        const el = e.currentTarget;
        const isAtTop = el.scrollTop === 0;
        const isAtBottom = Math.abs(el.scrollHeight - el.scrollTop - el.clientHeight) <= 1;

        if (e.deltaY > 0 && !isAtBottom) {
            e.stopPropagation(); // Jangan pindah slide kalau belum mentok bawah
        } else if (e.deltaY < 0 && !isAtTop) {
            e.stopPropagation(); // Jangan pindah slide kalau belum mentok atas
        }
    };

    return (
        <section className="h-screen w-full flex flex-col items-center justify-center px-6 pt-2 md:pt-10 shrink-0 relative">
            <h2 className="text-white text-2xl md:text-4xl font-bold mb-6 md:mb-8 tracking-tight">Experience</h2>

            <div className="inner-scroll-container flex flex-col gap-4 w-full max-w-3xl overflow-y-auto pr-2 pb-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" style={{ maxHeight: "68vh" }} onWheel={handleInnerScroll}>
                <div className="w-full border border-white/10 p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] shadow-lg">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex items-start gap-3 md:gap-4">
                            {/* Logo Box */}
                            <div className="w-11 h-11 md:w-12 md:h-12 shrink-0 rounded-lg md:rounded-xl bg-white/10 flex items-center justify-center p-1.5 border border-white/10 shadow-inner">
                                <img src={logoSot} alt="Seputar Otaku Logo" className="w-full h-full object-contain" />
                            </div>

                            {/* Title and Company */}
                            <div className="flex flex-col pt-0.5">
                                <h3 className="text-white text-base md:text-lg font-bold">Social Media Contributor</h3>
                                <a href="https://www.instagram.com/seputarotaku/" target="_blank" rel="noopener noreferrer" className="text-gray-400 text-xs md:text-sm hover:text-white transition-colors mt-0.5">
                                    Seputar Otaku ↗
                                </a>
                            </div>
                        </div>

                        {/* Date */}
                        <div className="text-gray-400 text-xs md:text-sm font-medium sm:pt-1 sm:text-right">Maret 2026 - Present</div>
                    </div>

                    {/* Bullet Points */}
                    <div className="mt-4 sm:mt-3 sm:ml-16">
                        <ul className="list-disc list-outside text-gray-300 space-y-1.5 text-xs md:text-sm leading-relaxed ml-4">
                            <li>Melakukan riset tren dan topik terkini untuk memastikan konten tetap relevan</li>
                            <li>Berkolaborasi dengan tim dalam perencanaan dan publikasi konten.</li>
                            <li>Menulis caption informatif dan menarik untuk meningkatkan engagement audiens.</li>
                            <li>Membuat konten media sosial bertema anime, manga, dan budaya Jepang.</li>
                        </ul>
                    </div>
                </div>

                <div className="w-full border border-white/10 p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] shadow-lg">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex items-start gap-3 md:gap-4">
                            {/* Logo Box */}
                            <div className="w-11 h-11 md:w-12 md:h-12 shrink-0 rounded-lg md:rounded-xl bg-white/10 flex items-center justify-center p-1.5 border border-white/10 shadow-inner">
                                <img src={logoVspace} alt="VTuber Space Logo" className="w-full h-full object-contain" />
                            </div>

                            {/* Title and Company */}
                            <div className="flex flex-col pt-0.5">
                                <h3 className="text-white text-base md:text-lg font-bold">Social Media Contributor</h3>
                                <a href="https://www.instagram.com/vtuberspace/" target="_blank" rel="noopener noreferrer" className="text-gray-400 text-xs md:text-sm hover:text-white transition-colors mt-0.5">
                                    Vtuber Space ↗
                                </a>
                            </div>
                        </div>

                        {/* Date */}
                        <div className="text-gray-400 text-xs md:text-sm font-medium sm:pt-1 sm:text-right">Agustus 2026 - Present</div>
                    </div>

                    {/* Bullet Points */}
                    <div className="mt-4 sm:mt-3 sm:ml-16">
                        <ul className="list-disc list-outside text-gray-300 space-y-1.5 text-xs md:text-sm leading-relaxed ml-4">
                            <li>Melakukan riset tren dan topik terseputar VTuber</li>
                            <li>Menulis caption informatif dan menarik untuk meningkatkan engagement audiens.</li>
                            <li>Membuat konten media sosial seputar VTuber</li>
                        </ul>
                    </div>
                </div>

                <div className="w-full border border-white/10 p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] shadow-lg">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex items-start gap-3 md:gap-4">
                            {/* Logo Box */}
                            <div className="w-11 h-11 md:w-12 md:h-12 shrink-0 rounded-lg md:rounded-xl bg-white/10 flex items-center justify-center p-1.5 border border-white/10 shadow-inner">
                                <img src={logoSeveninc} alt="Seven Inc Logo" className="w-full h-full object-contain" />
                            </div>

                            {/* Title and Company */}
                            <div className="flex flex-col pt-0.5">
                                <h3 className="text-white text-base md:text-lg font-bold">Programmer (Front End / Back End)</h3>
                                <a href="https://maps.app.goo.gl/f8p36ExV98vUVvmTA" target="_blank" rel="noopener noreferrer" className="text-gray-400 text-xs md:text-sm hover:text-white transition-colors mt-0.5">
                                    Seven Inc ↗
                                </a>
                            </div>
                        </div>

                        {/* Date */}
                        <div className="text-gray-400 text-xs md:text-sm font-medium sm:pt-1 sm:text-right">Agustus 2026 - November 2026</div>
                    </div>

                    {/* Bullet Points */}
                    <div className="mt-4 sm:mt-3 sm:ml-16">
                        <ul className="list-disc list-outside text-gray-300 space-y-1.5 text-xs md:text-sm leading-relaxed ml-4">
                            <li>Melakukan pengembangan dan penyempurnaan aplikasi web menggunakan framework Laravel dan Codeigniter.</li>
                            <li>Membangun fitur bisnis dan sistem internal, meliputi presensi fisik/online pemagang, verifikasi penugasan dua tingkat, modul CRM, serta integrasi WhatsApp API.</li>
                            <li>Melakukan migrasi antarmuka pengguna, integrasi API Key, serta deployment dan konfigurasi aplikasi ke server hosting (production).</li>
                            <li>Menangani pemeliharaan sistem harian, perbaikan bug logika data/stok, serta pencadangan (backup) source code dan database perusahaan.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
