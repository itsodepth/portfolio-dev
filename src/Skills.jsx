import { FaHtml5, FaCss3Alt, FaReact, FaBootstrap, FaFigma, FaLaravel } from "react-icons/fa";
import { SiJavascript, SiTailwindcss, SiCanva, SiCodeigniter } from "react-icons/si";

export default function Skills() {
    const handleInnerScroll = (e) => {
        const el = e.currentTarget;
        const isAtTop = el.scrollTop === 0;
        const isAtBottom = Math.abs(el.scrollHeight - el.scrollTop - el.clientHeight) <= 1;

        if (e.deltaY > 0 && !isAtBottom) {
            e.stopPropagation();
        } else if (e.deltaY < 0 && !isAtTop) {
            e.stopPropagation();
        }
    };

    return (
        <section className="h-screen w-full flex flex-col items-center justify-center px-6 pt-2 md:pt-10 shrink-0 relative">
            <h2 className="text-white text-2xl md:text-4xl font-bold mb-6 md:mb-8">Skills</h2>

            <div className="inner-scroll-container grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 w-full max-w-4xl overflow-y-auto pr-1 pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" style={{ maxHeight: "68vh" }} onWheel={handleInnerScroll}>
                {[
                    { name: "HTML", level: "85%", icon: FaHtml5, color: "text-orange-500" },
                    { name: "CSS", level: "80%", icon: FaCss3Alt, color: "text-blue-500" },
                    { name: "JavaScript", level: "45%", icon: SiJavascript, color: "text-yellow-400" },
                    { name: "React", level: "30%", icon: FaReact, color: "text-cyan-400" },
                    { name: "Tailwind CSS", level: "50%", icon: SiTailwindcss, color: "text-teal-400" },
                    { name: "Bootstrap", level: "70%", icon: FaBootstrap, color: "text-purple-500" },
                    { name: "Laravel", level: "50%", icon: FaLaravel, color: "text-red-500" },
                    { name: "CodeIgniter", level: "50%", icon: SiCodeigniter, color: "text-orange-600" },
                    { name: "Canva", level: "80%", icon: SiCanva, color: "text-blue-400" },
                    { name: "Figma", level: "80%", icon: FaFigma, color: "text-pink-400" },
                ].map((skill, i) => (
                    <div key={i} className="border border-white/10 rounded-xl md:rounded-2xl p-4 md:p-5 bg-white/2 hover:bg-white/6 hover:border-white/20 transition-all duration-300 text-center group flex flex-col items-center">
                        <skill.icon className={`text-3xl md:text-4xl mb-2.5 ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
                        <h3 className="text-white text-xs md:text-sm font-semibold mb-2.5">{skill.name}</h3>
                        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-linear-to-r from-white/60 to-white rounded-full transition-all duration-700 group-hover:shadow-[0_0_12px_rgba(255,255,255,0.3)]" style={{ width: skill.level }} />
                        </div>
                        <p className="text-white/40 text-[11px] mt-1.5">{skill.level}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
