import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function ShowcaseCarousel({ title, items, ctaLabel }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [statusByUrl, setStatusByUrl] = useState({});

    const currentItem = items[currentIndex];
    const previewUrl = `https://s0.wp.com/mshots/v1/${encodeURIComponent(currentItem.link)}?w=1200`;
    const imgStatus = statusByUrl[currentItem.link] || "loading";

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % items.length);
    };

    const markStatus = (url, status) => {
        setStatusByUrl((prev) => (prev[url] === status ? prev : { ...prev, [url]: status }));
    };

    return (
        <section className="h-screen w-full flex flex-col items-center justify-center px-4 sm:px-6 pt-20 md:pt-24 pb-6 shrink-0 relative">
            <h2 className="text-white text-2xl md:text-4xl font-bold mb-5 md:mb-7 tracking-tight">{title}</h2>

            <div className="flex items-center justify-center gap-3 md:gap-5 w-full max-w-2xl md:max-w-3xl">
                <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Sebelumnya"
                    className="hidden md:flex w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 hover:border-white/30 text-white/70 hover:text-white items-center justify-center transition-all duration-200 cursor-pointer shrink-0"
                >
                    <FaChevronLeft className="text-sm" />
                </button>

                <a
                    href={currentItem.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block w-full max-w-lg md:max-w-xl border border-white/10 rounded-2xl overflow-hidden bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300 shadow-xl"
                >
                    {/* Website Preview */}
                    <div className="relative w-full h-44 sm:h-52 md:h-56 bg-white/5 border-b border-white/10 overflow-hidden">
                        {imgStatus === "loading" && (
                            <div className="absolute inset-0 flex items-center justify-center bg-white/[0.03] animate-pulse">
                                <span className="text-white/35 text-xs">Memuat preview...</span>
                            </div>
                        )}

                        {imgStatus === "error" ? (
                            <div className="w-full h-full flex flex-col items-center justify-center px-4 text-center bg-white/[0.02]">
                                <span className="text-white/45 text-xs font-medium">Preview tidak tersedia</span>
                                <span className="text-white/30 text-[11px] mt-1 truncate max-w-full">{currentItem.link}</span>
                            </div>
                        ) : (
                            <img
                                key={currentItem.link}
                                src={previewUrl}
                                alt={`Preview ${currentItem.title}`}
                                onLoad={() => markStatus(currentItem.link, "loaded")}
                                onError={() => markStatus(currentItem.link, "error")}
                                className={`w-full h-full object-cover object-top group-hover:scale-[1.02] transition-all duration-500 ${
                                    imgStatus === "loaded" ? "opacity-100" : "opacity-0"
                                }`}
                            />
                        )}
                    </div>

                    {/* Card Content */}
                    <div className="p-4 sm:p-5 md:p-6">
                        <span className="text-[10px] text-white/40 uppercase tracking-widest border border-white/15 rounded-full px-2.5 py-0.5 inline-block mb-2">
                            {currentItem.tag}
                        </span>
                        <h3 className="text-white text-base md:text-lg font-semibold mb-1 group-hover:translate-x-1 transition-transform duration-300 line-clamp-1">
                            {currentItem.title}
                        </h3>
                        <p className="text-white/55 text-xs md:text-sm leading-relaxed line-clamp-2">{currentItem.desc}</p>
                        <span className="text-white/45 text-xs mt-3 inline-block group-hover:text-white transition-colors">
                            {ctaLabel}
                        </span>
                    </div>
                </a>

                <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Selanjutnya"
                    className="hidden md:flex w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 hover:border-white/30 text-white/70 hover:text-white items-center justify-center transition-all duration-200 cursor-pointer shrink-0"
                >
                    <FaChevronRight className="text-sm" />
                </button>
            </div>

            {/* Pagination + Mobile Arrows */}
            <div className="flex items-center justify-center gap-4 mt-4 md:mt-5">
                <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Sebelumnya"
                    className="flex md:hidden w-9 h-9 rounded-full border border-white/15 bg-white/5 active:bg-white/15 text-white/80 items-center justify-center transition-colors cursor-pointer"
                >
                    <FaChevronLeft className="text-xs" />
                </button>

                <span className="text-white/60 text-xs md:text-sm font-medium tracking-wider tabular-nums">
                    {currentIndex + 1}/{items.length}
                </span>

                <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Selanjutnya"
                    className="flex md:hidden w-9 h-9 rounded-full border border-white/15 bg-white/5 active:bg-white/15 text-white/80 items-center justify-center transition-colors cursor-pointer"
                >
                    <FaChevronRight className="text-xs" />
                </button>
            </div>
        </section>
    );
}
