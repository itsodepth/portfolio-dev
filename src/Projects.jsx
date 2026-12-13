import ShowcaseCarousel from "./ShowcaseCarousel";

const projects = [
    { title: "Solo Imlek Run 2027", desc: "Website untuk pendaftaran event fun run Solo Imlek Run 2027", tag: "Web Dev", link: "https://soloimlekrun2027.mettanews.id/" },
    { title: "Desa Prima Kenteng", desc: "Website UMKM Desa Prima di Desa Kenteng, Gunung Kidul", tag: "Web Dev", link: "https://desaprimakenteng.vercel.app/" },
    { title: "Mini Herbal KKN", desc: "Projek website KKN berisi pengetahuan tanaman herbal", tag: "Web Dev", link: "https://miniherbal-kknt48udb.vercel.app/" },
    { title: "Zenigma", desc: "Website sederhana untuk timer pomodoro bagi mahasiswa", tag: "Web Dev", link: "https://zenigma.vercel.app/" },
    { title: "Apajatugas", desc: "Website untuk mencatat todo list dengan penyimpanan lokal", tag: "Web Dev", link: "https://apajatugas.vercel.app/" },
    { title: "Notenote", desc: "Website untuk melakukan penulisan deskripsi dan pencatatan", tag: "Web Dev", link: "https://notebynode.vercel.app/" },
    { title: "Task Seven Inc", desc: "Website untuk penugasan serta monitoring tugas bagi karyawan perusahaan Seven Inc", tag: "Web Dev", link: "https://task.republikweb.net/" },
];

export default function Projects() {
    return <ShowcaseCarousel title="Projects" items={projects} ctaLabel="Lihat Project ↗" />;
}
