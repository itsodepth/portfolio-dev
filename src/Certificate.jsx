import ShowcaseCarousel from "./ShowcaseCarousel";

const certificates = [
    { title: "Sertifikat Kelas Belajar Dasar HTML", desc: "Sertifikat pencapaian kelas belajar dasar HTML", tag: "CODEPOLITAN", link: "https://www.codepolitan.com/c/4QLUZPH/" },
    { title: "Sertifikat Kelas Belajar Dasar CSS", desc: "Sertifikat pencapaian kelas belajar dasar CSS", tag: "CODEPOLITAN", link: "https://www.codepolitan.com/c/I4QBKOZ/" },
    { title: "Sertifikat Kelas Belajar Bootstrap CSS Framework", desc: "Sertifikat pencapaian kelas belajar framework Bootstrap", tag: "CODEPOLITAN", link: "https://www.codepolitan.com/c/8H2B1MG/" },
    { title: "Intro to Software Engineering", desc: "Sertifikat pencapaian kelas belajar dasar HTML, CSS, Javascript", tag: "RevoU", link: "https://drive.google.com/file/d/1-RF8gO2uJ_dG2mJcQarPM1W173tjqORx/view" },
    { title: "Code Generation and Optimization Using IBM Granite", desc: "Sertifikat pencapaian kelas belajar optimisasi kode menggunakan IBM Granite", tag: "IBM", link: "https://www.credly.com/badges/5ca7a01c-ec36-4c60-b42c-c6554b45ebe3/linked_in_profile" },
    { title: "Belajar Dasar AI", desc: "Sertifikat pencapaian kelas belajar pengenalan AI", tag: "Dicoding Indonesia", link: "https://www.dicoding.com/certificates/RVZKGRKDOXD5" },
    { title: "Belajar Dasar Pemrograman Web", desc: "Sertifikat pencapaian kelas belajar dasar Pemrograman Web", tag: "Dicoding Indonesia", link: "https://www.dicoding.com/certificates/L4PQ2EGY2ZO1" },
    { title: "Belajar Dasar Pemrograman JavaScript", desc: "Sertifikat pencapaian kelas belajar dasar pemrograman Javascript", tag: "Dicoding Indonesia", link: "https://www.dicoding.com/certificates/JLX15JOK5Z72" },
];

export default function Certificate() {
    return <ShowcaseCarousel title="Certificates" items={certificates} ctaLabel="Lihat Sertifikat ↗" />;
}
