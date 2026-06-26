"use client";

import { useState } from "react";
import styles from "./Navbar.module.css";
import {
  Menu,
  X,
  Search,
  ShoppingBag,
  ChevronDown,
} from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        {/* Mobile Menu Button */}
        <button
          className={styles.mobileMenuBtn}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Left Links */}
        <div
          className={`${styles.navLinks} ${
            open ? styles.showMenu : ""
          }`}
        >
          <a href="#">Shop</a>

          <a href="#">
            Categories
            <ChevronDown size={14} />
          </a>

          <a href="#">Contact Us</a>
        </div>

        {/* Logo */}
        <div className={styles.logo}>
          <img
            src="/Logo.svg"
            alt="logo"
          />
        </div>

        {/* Right Icons */}
        <div className={styles.actions}>
          <button className={styles.iconBtn}>
            <Search size={18} />
          </button>

          <button className={styles.iconBtn}>
            <ShoppingBag size={18} />
          </button>
        </div>
      </nav>
    </header>
  );
}