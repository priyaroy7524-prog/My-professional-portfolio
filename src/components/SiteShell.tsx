"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { NAV, PROFILE } from "@/lib/data";
import Icon from "./Icons";
import ChatAgent from "./ChatAgent";

export default function SiteShell({children}:{children:ReactNode}) {
  const pathname = usePathname();
  const [menu,setMenu]=useState(false);
  const [chatOpen,setChatOpen]=useState(false);
  const [teaserVisible,setTeaserVisible]=useState(true);

  useEffect(()=>{
    setMenu(false);
    // Observe the new route's content, including newly mounted page elements.
    const elements = document.querySelectorAll(".reveal");
    if (typeof IntersectionObserver === "undefined") {
      elements.forEach(el=>el.classList.add("visible"));
    }
    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(entries=>{
          entries.forEach(entry=>{
            if(entry.isIntersecting){
              entry.target.classList.add("visible");
              observer?.unobserve(entry.target);
            }
          });
        },{threshold:0.12})
      : null;
    elements.forEach(el=>observer?.observe(el));
    const scroll=()=>setTeaserVisible(window.scrollY<400);
    scroll();
    window.addEventListener("scroll",scroll,{passive:true});
    return ()=>{observer?.disconnect();window.removeEventListener("scroll",scroll)};
  },[pathname]);
  useEffect(()=>{
    if(!menu)return;
    const close=(event:KeyboardEvent)=>{if(event.key==="Escape")setMenu(false)};
    window.addEventListener("keydown",close);
    return ()=>window.removeEventListener("keydown",close);
  },[menu]);

  const isActive=(href:string)=>pathname===href;
  const navigation=(mobile=false)=>NAV.map(({href,label})=>(
    <Link key={href} href={href} className={isActive(href)?"active":""}
      aria-current={isActive(href)?"page":undefined} onClick={()=>{if(mobile)setMenu(false)}}>
      {label}
    </Link>
  ));

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <header className="site-header">
        <div className="nav-inner flex items-center justify-between">
          <Link href="/" className="logo" aria-label="Priya Roy home">
            <img src="/images/logo.png" alt="Priya Roy Logo" className="brand-logo" width={100} height={100}/>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">{navigation()}</nav>
          <div className="nav-actions flex items-center gap-2.5">
            <button type="button" className="ai-nav" onClick={()=>{setMenu(false);setChatOpen(v=>!v)}} aria-expanded={chatOpen} aria-controls={chatOpen?"priya-agent":undefined}>
              <Icon name="sparkle" size={17}/><span>AI Agent</span>
            </button>
            <button type="button" className="menu-button" onClick={()=>{setMenu(v=>!v);setChatOpen(false)}} aria-expanded={menu} aria-controls={menu?"mobile-navigation":undefined} aria-label={menu?"Close menu":"Open menu"}>
              <Icon name={menu?"close":"menu"} size={23}/>
            </button>
          </div>
        </div>
        {menu&&<nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation(true)}</nav>}
      </header>
      <ChatAgent open={chatOpen} setOpen={setChatOpen} showTeaser={teaserVisible}/>
      <main id="main-content" key={pathname} className="route-content" tabIndex={-1}>{children}</main>
      <footer className="section-shell site-footer">
        <div className="footer-top">
          <div><Link href="/" className="logo">Priya<span>.</span></Link><p>Full MERN Stack Developer · Responsive websites and interactive experiences.</p></div>
          <div className="footer-socials">
            <a className="outline-button" href={PROFILE.github} rel="noopener noreferrer" target="_blank"><Icon name="github" size={18}/>GitHub</a>
            <a className="outline-button" href={PROFILE.linkedin} rel="noopener noreferrer" target="_blank"><Icon name="linkedin" size={18}/>LinkedIn</a>
          </div>
        </div>
        <ul className="footer-contact">
  <li>
    <Icon name="phone" size={18} />
    <a href={`tel:${PROFILE.phoneHref}`}>
      {PROFILE.phone}
    </a>
  </li>

  <li>
    <Icon name="mail" size={18} />
    <a href={`mailto:${PROFILE.email}`}>
      {PROFILE.email}
    </a>
  </li>

  <li>
    <Icon name="location" size={18} />
    <span>Noida, Uttar Pradesh, India</span>
  </li>
</ul>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Priya. All rights reserved.</span>
          <div className="footer-links">{NAV.map(({href,label})=><Link key={href} href={href}>{label}</Link>)}</div>
        </div>
      </footer>
    </>
  )
}
