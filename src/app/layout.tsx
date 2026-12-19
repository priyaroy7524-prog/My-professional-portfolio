import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import SiteShell from '@/components/SiteShell';
const poppins=localFont({src:[{path:'../fonts/poppins-regular.ttf',weight:'400',style:'normal'},{path:'../fonts/poppins-bold.ttf',weight:'700',style:'normal'}],display:'swap',variable:'--font-poppins'});
export const metadata:Metadata={title:{default:'Priya Roy | Full Stack Developer',template:'%s | Priya Roy'},description:'Full-stack developer portfolio: interactive websites, Next.js, React, backend development and projects. Explore my work and ask my portfolio assistant.'};
export const viewport:Viewport={themeColor:'#17141c',width:'device-width',initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={poppins.variable}><body><SiteShell>{children}</SiteShell></body></html>}
