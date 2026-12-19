export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  file?: string;
  preview?: string;
  note?: string;
};

export const CERTIFICATES: Certificate[] = [
  {
    id: "diploma",
    title: "MERN Full Stack Development Diploma",
    issuer: "APTRON Academic",
    date: "2023",
    file: "/certificates/certificate.pdf",
    preview: "/certificates/diploma-preview.png",
  },
  {
    id: "internship",
    title: "Full Stack Development Internship",
    issuer: "Earthmaa Foods",
    date: "2026",
    file: "/certificates/Interns%20Certificate.pdf",
    preview: "/certificates/internship-preview.png",
  },
];