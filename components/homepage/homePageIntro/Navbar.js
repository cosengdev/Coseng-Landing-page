"use client";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import classes from "./Navbar.module.css";
import { usePathname } from "next/navigation";


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  return (
    <nav className={classes.navbar}>
      <Link href="/" className={classes.logoLink}>
        <div className={classes.logoContainer}>
          <Image
            src="/images/cosenglogo.png"
            alt="Coseng Logo"
            width={160}
            height={70}
            className={classes.logoImage}
            priority
          />
        </div>
      </Link>

      {/* Desktop links */}
      <ul className={classes.navLinks}>
        <li>
          <Link href="/" className={isActive("/") ? classes.active : ""}>
            Home
          </Link>
        </li>
        <li>
          <Link href="/reviews" className={isActive("/reviews") ? classes.active : ""}>
            Reviews
          </Link>
        </li>
        
        {/* <li className={classes.dropdown}>
          <Link href="#services" className={classes.dropbtn}>Services</Link>
          <div className={classes.dropdownContent}>
            <Link href="/TechConsult">Tech Consulting</Link>
            <Link href="/engineering">Engineering</Link>
            <Link href="#property">Property Management</Link>
            <Link href="/photography">Photography</Link>
          </div>
        </li>
        {/* <li><Link href="#cta">Contact</Link></li> */}
        {/* <li><Link href="/contact">Contact</Link></li> */}
        <li>
          <Link href="/about" className={isActive("/about") ? classes.active : ""}>
            About Us
          </Link>
        </li>
      </ul>

      {/* CTA Button */}
      <Link href="/contact" className={classes.btnWrap} aria-label="Contact us">
        <div className={classes.rippleRing}></div>
        <div className={classes.rippleRing}></div>
        <div className={classes.rippleRing}></div>
        <button 
          className={classes.liquidBtn} 
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
            const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
            e.currentTarget.style.setProperty('--mx', x + '%');
            e.currentTarget.style.setProperty('--my', y + '%');
          }}
          tabIndex="-1"
        >
          <div className={classes.glassBody}>
            <div className={classes.glassFill}></div>
            <div className={classes.glassBorder}></div>
            <div className={classes.glassSpecular}></div>
            <div className={classes.glassShineBottom}></div>
            <div className={classes.glassDepth}></div>
          </div>
          <span className={classes.btnContent}>
            Contact Us
          </span>
        </button>
      </Link>

      {/* Mobile hamburger */}
      <button
        className={classes.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <ul className={classes.mobileMenu}>
          <li><Link href="/" className={isActive("/") ? classes.active : ""} onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link href="/reviews" className={isActive("/reviews") ? classes.active : ""} onClick={() => setMenuOpen(false)}>Reviews</Link></li>
          <li><Link href="/about" className={isActive("/about") ? classes.active : ""} onClick={() => setMenuOpen(false)}>About</Link></li>
          <li className={classes.mobileDropdown}>
            <span className={classes.mobileDropbtn}>Services</span>
            <ul className={classes.mobileDropdownContent}>
              <li><Link href="/TechConsult" className={isActive("/TechConsult") ? classes.active : ""} onClick={() => setMenuOpen(false)}>Tech Consulting</Link></li>
              <li><Link href="/engineering" className={isActive("/engineering") ? classes.active : ""} onClick={() => setMenuOpen(false)}>Engineering</Link></li>
              {/* <li><Link href="/property" onClick={() => setMenuOpen(false)}>Property Management</Link></li> */}
              <li><Link href="/photography" className={isActive("/photography") ? classes.active : ""} onClick={() => setMenuOpen(false)}>Photography</Link></li>
            </ul>
          </li>
          <li><Link href="#cta" onClick={() => setMenuOpen(false)}>Contact</Link></li>
          <li>
            <Link href="mailto:contact@coseng.co.uk" onClick={() => setMenuOpen(false)}>
              Get in Touch
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}
