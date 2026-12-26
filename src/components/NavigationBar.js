import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from "react-router-dom";
import { FaWhatsapp } from 'react-icons/fa';
import { LuBot, LuGamepad2, LuCode, LuMegaphone, LuShieldCheck, LuSettings, LuBrain, LuTrendingUp, LuCpu, LuSmartphone, LuDatabase, LuLink, LuFileText, LuPalette, LuBookOpen, LuShoppingBag, LuChevronDown, LuMenu, LuX, LuArrowRight, LuBadgeCheck, LuGraduationCap, LuBaby, LuSearch, LuPhone } from 'react-icons/lu';
import logo from '../components/logo.png';
import { courseHref, hubHref, useCatalog } from './v2/courseCatalog';
import { SITE } from '../config/siteConfig';

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Dosis:wght@400;600;700;800&family=Bebas+Neue&display=swap');

  :root {
    --cbn-height: 72px;
    --cbn-bg: #0a0a0f;
    --cbn-orange: #ffa500;
    --cbn-orange-dim: rgba(255,165,0,0.12);
    --cbn-border: rgba(255,165,0,0.12);
    --cbn-text: rgba(255,255,255,0.82);
  }

  .cbn-bar {
    position: sticky; top: 0; width: 100%;
    height: var(--cbn-height);
    background: var(--cbn-bg);
    border-bottom: 1px solid var(--cbn-border);
    z-index: 1000;
    transition: box-shadow 0.3s, border-color 0.3s;
    font-family: "Dosis", sans-serif;
  }
  .cbn-bar.cbn-scrolled {
    box-shadow: 0 4px 40px rgba(0,0,0,0.7);
    border-bottom-color: rgba(255,165,0,0.22);
  }
  .cbn-bar::after {
    content: ""; position: absolute; bottom: -1px; left: 0;
    height: 2px; width: 0;
    background: linear-gradient(90deg, #ffa500, rgba(255,165,0,0.2));
    transition: width 0.5s ease; pointer-events: none;
  }
  .cbn-bar.cbn-scrolled::after { width: 100%; }

  .cbn-inner {
    height: var(--cbn-height);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 1.25rem; max-width: 1200px; margin: 0 auto;
    width: 100%; box-sizing: border-box;
  }

  .cbn-brand {
    display: flex; align-items: center; gap: 11px;
    text-decoration: none !important; flex-shrink: 0;
  }
  .cbn-logo-wrap {
    width: 38px; height: 38px; border-radius: 4px;
    border: 1px solid rgba(255,165,0,0.25); overflow: hidden;
    display: flex; align-items: center; justify-content: center;
    background: rgba(255,165,0,0.06);
  }
  .cbn-logo { width: 28px; height: 28px; object-fit: contain; }
  .cbn-brand-name {
    font-family: "Bebas Neue", sans-serif; font-size: 24px;
    letter-spacing: 2.5px; color: #fff; line-height: 1;
    display: flex; align-items: baseline;
  }
  .cbn-brand-name em { color: var(--cbn-orange); font-style: normal; }

  /* desktop links */
  .cbn-links {
    display: flex; align-items: center; gap: 4px; flex: 1; justify-content: center;
  }
  .cbn-link {
    position: relative; color: var(--cbn-text) !important;
    font-weight: 700; font-size: 10px; letter-spacing: 1.5px;
    text-transform: uppercase; text-decoration: none !important;
    padding: 6px 14px; border-radius: 3px; transition: color 0.2s;
  }
  .cbn-link::after {
    content: ""; position: absolute; bottom: 0; left: 14px; right: 14px;
    height: 1px; background: var(--cbn-orange);
    transform: scaleX(0); transform-origin: left;
    transition: transform 0.25s cubic-bezier(0.22,1,0.36,1);
  }
  .cbn-link:hover, .cbn-link.cbn-active { color: #fff !important; }
  .cbn-link:hover::after, .cbn-link.cbn-active::after { transform: scaleX(1); }
  .cbn-link.cbn-active { color: var(--cbn-orange) !important; }

  /* ── DROPDOWN TRIGGER ── */
  .cbn-dropdown-wrap {
    position: relative;
  }
  .cbn-dropdown-trigger {
    display: flex; align-items: center; gap: 5px;
    color: var(--cbn-text); font-weight: 700; font-size: 10px;
    letter-spacing: 1.5px; text-transform: uppercase;
    background: none; border: none; cursor: pointer;
    padding: 6px 14px; border-radius: 3px; transition: color 0.2s;
    font-family: "Dosis", sans-serif; position: relative;
  }
  .cbn-dropdown-trigger::after {
    content: ""; position: absolute; bottom: 0; left: 14px; right: 14px;
    height: 1px; background: var(--cbn-orange);
    transform: scaleX(0); transform-origin: left;
    transition: transform 0.25s cubic-bezier(0.22,1,0.36,1);
  }
  .cbn-dropdown-trigger:hover,
  .cbn-dropdown-trigger.open { color: #fff; }
  .cbn-dropdown-trigger:hover::after,
  .cbn-dropdown-trigger.open::after { transform: scaleX(1); }
  .cbn-dropdown-trigger.open { color: var(--cbn-orange); }
  .cbn-chevron {
    font-size: 8px; transition: transform 0.2s; display: inline-block;
    color: rgba(255,165,0,0.6);
  }
  .cbn-chevron.open { transform: rotate(180deg); }

  /* ── DROPDOWN PANEL ── */
  .cbn-dropdown {
    position: absolute; top: calc(100% + 12px); left: 50%;
    transform: translateX(-50%);
    background: #0d0d18;
    border: 1px solid rgba(255,165,0,0.15);
    border-radius: 14px; padding: 8px;
    min-width: 280px;
    box-shadow: 0 24px 60px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,165,0,0.05);
    z-index: 200;
    animation: cbn-drop 0.2s cubic-bezier(0.22,1,0.36,1);
  }
  .cbn-dropdown::before {
    content: ""; position: absolute; top: -6px; left: 50%; transform: translateX(-50%);
    width: 12px; height: 12px; background: #0d0d18;
    border-left: 1px solid rgba(255,165,0,0.15);
    border-top: 1px solid rgba(255,165,0,0.15);
    transform: translateX(-50%) rotate(45deg);
  }
  .cbn-dropdown-label {
    font-size: 8px; font-weight: 800; letter-spacing: 2.5px; text-transform: uppercase;
    color: rgba(255,165,0,0.35); padding: 4px 10px 6px; display: block;
  }
  .cbn-dropdown-item {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 12px; border-radius: 9px; text-decoration: none !important;
    transition: background 0.18s;
    cursor: pointer;
  }
  .cbn-dropdown-item:hover { background: rgba(255,165,0,0.06); }
  .cbn-dropdown-item.active { background: rgba(255,165,0,0.08); }
  .cbn-dd-icon {
    width: 36px; height: 36px; border-radius: 8px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center; font-size: 16px;
  }
  .cbn-dd-text {}
  .cbn-dd-name {
    font-size: 12.5px; font-weight: 800; letter-spacing: 0.5px;
    color: rgba(255,255,255,0.85); margin-bottom: 2px;
  }
  .cbn-dd-desc {
    font-size: 10px; font-weight: 600; color: rgba(255,255,255,0.3);
  }
  .cbn-dropdown-divider {
    height: 1px; background: rgba(255,255,255,0.05); margin: 6px 4px;
  }

  /* challenge link */
  .cbn-challenge-link {
    position: relative; color: var(--cbn-text) !important;
    font-weight: 700; font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase;
    text-decoration: none !important; padding: 6px 14px; border-radius: 3px;
    transition: color 0.2s; display: flex; align-items: center; gap: 6px;
  }
  .cbn-challenge-link::after {
    content: ""; position: absolute; bottom: 0; left: 14px; right: 14px;
    height: 1px; background: var(--cbn-orange);
    transform: scaleX(0); transform-origin: left;
    transition: transform 0.25s cubic-bezier(0.22,1,0.36,1);
  }
  .cbn-challenge-link:hover,.cbn-challenge-link.cbn-active { color: #fff !important; }
  .cbn-challenge-link:hover::after,.cbn-challenge-link.cbn-active::after { transform: scaleX(1); }
  .cbn-challenge-link.cbn-active { color: var(--cbn-orange) !important; }
  .cbn-new-badge {
    display: inline-flex; align-items: center; gap: 3px;
    background: rgba(255,165,0,0.15); border: 1px solid rgba(255,165,0,0.3);
    color: #ffa500; font-size: 7px; font-weight: 800; letter-spacing: 1.5px;
    padding: 2px 5px; border-radius: 3px; line-height: 1;
    animation: cbn-badge-pulse 2s ease-in-out infinite;
  }
  .cbn-new-badge-dot {
    width: 4px; height: 4px; border-radius: 50%; background: #ffa500;
    animation: cbn-dot-blink 1.5s ease-in-out infinite; flex-shrink: 0;
  }

  /* action buttons */
  .cbn-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
  .cbn-btn {
    display: flex; align-items: center; gap: 7px;
    text-decoration: none !important; font-family: "Dosis", sans-serif;
    font-weight: 800; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase;
    padding: 8px 18px; border-radius: 3px;
    border: 1px solid rgba(255,165,0,0.35); color: var(--cbn-orange) !important;
    background: transparent;
    transition: background 0.25s, border-color 0.25s, color 0.25s, box-shadow 0.25s;
    white-space: nowrap;
  }
  .cbn-btn:hover {
    background: var(--cbn-orange); border-color: var(--cbn-orange);
    color: #0a0a0f !important; box-shadow: 0 4px 18px rgba(255,165,0,0.25);
  }
  .cbn-btn--fill {
    background: var(--cbn-orange); border-color: var(--cbn-orange);
    color: #0a0a0f !important; box-shadow: 0 4px 18px rgba(255,165,0,0.2);
  }
  .cbn-btn--fill:hover { background: transparent; color: var(--cbn-orange) !important; box-shadow: none; }

  /* mobile */
  .cbn-toggle {
    display: none; width: 40px; height: 40px;
    align-items: center; justify-content: center;
    background: var(--cbn-orange-dim); border: 1px solid rgba(255,165,0,0.2);
    border-radius: 4px; cursor: pointer; transition: background 0.2s;
    outline: none; flex-shrink: 0;
  }
  .cbn-toggle:hover { background: rgba(255,165,0,0.2); }
  .cbn-overlay {
    position: fixed; top: var(--cbn-height); left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.75); z-index: 998;
  }
  .cbn-drawer {
    position: absolute; top: 100%; left: 0; right: 0;
    background: #0d0d12; border-bottom: 1px solid rgba(255,165,0,0.15);
    z-index: 999; overflow: hidden;
  }
  .cbn-drawer-inner { padding: 8px 0 16px; }
  .cbn-mobile-link {
    display: flex; align-items: center; gap: 10px;
    color: var(--cbn-text) !important; text-decoration: none !important;
    font-weight: 700; font-size: 13px; letter-spacing: 1.5px; text-transform: uppercase;
    padding: 14px 24px; border-left: 3px solid transparent;
    transition: color 0.2s, border-color 0.2s, background 0.2s;
  }
  .cbn-mobile-link:hover,.cbn-mobile-link.cbn-active {
    color: var(--cbn-orange) !important; border-left-color: var(--cbn-orange);
    background: rgba(255,165,0,0.04);
  }
  /* mobile store section */
  .cbn-mobile-section {
    padding: 4px 24px 2px;
    font-size: 8px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase;
    color: rgba(255,165,0,0.3); margin-top: 4px;
  }
  .cbn-mobile-store-link {
    display: flex; align-items: center; gap: 10px;
    color: var(--cbn-text) !important; text-decoration: none !important;
    font-weight: 700; font-size: 12.5px; letter-spacing: 1px; text-transform: uppercase;
    padding: 11px 24px; border-left: 3px solid transparent;
    transition: color 0.2s, border-color 0.2s, background 0.2s;
  }
  .cbn-mobile-store-link:hover,.cbn-mobile-store-link.cbn-active {
    color: var(--cbn-orange) !important; border-left-color: var(--cbn-orange);
    background: rgba(255,165,0,0.04);
  }
  .cbn-mobile-challenge {
    display: flex; align-items: center; justify-content: space-between;
    color: var(--cbn-text) !important; text-decoration: none !important;
    font-weight: 700; font-size: 13px; letter-spacing: 1.5px; text-transform: uppercase;
    padding: 14px 24px; border-left: 3px solid transparent;
    transition: color 0.2s, border-color 0.2s, background 0.2s;
    background: rgba(255,165,0,0.03);
  }
  .cbn-mobile-challenge:hover,.cbn-mobile-challenge.cbn-active {
    color: var(--cbn-orange) !important; border-left-color: var(--cbn-orange);
    background: rgba(255,165,0,0.07);
  }
  .cbn-mobile-challenge-left { display: flex; align-items: center; gap: 10px; }
  .cbn-mobile-divider { height: 1px; background: rgba(255,255,255,0.05); margin: 8px 24px; }
  .cbn-mobile-actions { display: flex; flex-direction: column; gap: 10px; padding: 10px 24px 4px; }
  .cbn-btn--mobile { justify-content: center; width: 100%; padding: 12px 18px; font-size: 13px; }


  /* ── COURSES MEGA MENU ── */
  .cbn-courses { display: flex; align-items: center; position: static; }
  .cbn-mega-toggle {
    display: inline-flex; align-items: center; justify-content: center;
    width: 22px; height: 28px; margin-left: -8px; background: none; border: 0; cursor: pointer;
    color: rgba(255,165,0,0.7); border-radius: 3px;
  }
  .cbn-mega-toggle:hover { color: #fff; }
  .cbn-mega-toggle:focus-visible, .cbn-mc:focus-visible, .cbn-mh a:focus-visible, .cbn-more:focus-visible, .cbn-mega-foot a:focus-visible { outline: 2px solid var(--cbn-orange); outline-offset: 2px; }
  .cbn-mega-toggle .cbn-chevron { color: inherit; }
  .cbn-mega {
    position: absolute; left: 50%; top: 100%; transform: translateX(-50%) translateY(8px);
    width: min(1120px, calc(100vw - 32px)); max-height: calc(100vh - var(--cbn-height) - 24px); overflow-y: auto;
    margin-top: 10px; background: #0d0d18; border: 1px solid rgba(255,165,0,0.16); border-radius: 16px;
    box-shadow: 0 28px 70px rgba(0,0,0,0.85);
    opacity: 0; visibility: hidden; pointer-events: none;
    transition: opacity .18s ease, transform .22s cubic-bezier(0.22,1,0.36,1), visibility 0s linear .2s;
    z-index: 1001; text-align: left;
  }
  .cbn-mega::before { content: ""; position: absolute; left: 0; right: 0; top: -30px; height: 30px; }
  .cbn-mega.open { opacity: 1; visibility: visible; pointer-events: auto; transform: translateX(-50%) translateY(0); transition-delay: 0s; }
  .cbn-mega-in { display: grid; grid-template-columns: 310px 1fr; gap: 0; }
  .cbn-mk { padding: 22px 22px 18px; background: linear-gradient(180deg, rgba(255,165,0,0.07), rgba(255,165,0,0.015)); border-right: 1px solid rgba(255,255,255,0.06); border-radius: 16px 0 0 0; }
  .cbn-ma { padding: 22px 24px 18px; }
  .cbn-mh { margin: 0 0 6px; font-size: 0; }
  .cbn-mh a { display: inline-flex; align-items: center; gap: 10px; text-decoration: none !important; color: #fff !important; font-family: "Bebas Neue", sans-serif; font-size: 22px; letter-spacing: 1.5px; line-height: 1.1; }
  .cbn-mh a:hover { color: var(--cbn-orange) !important; }
  .cbn-mh small { display: block; font-family: "Dosis", sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1.2px; color: rgba(255,165,0,0.75); text-transform: uppercase; margin-top: 2px; }
  .cbn-mh-ic { width: 34px; height: 34px; border-radius: 9px; display: grid; place-items: center; background: rgba(255,165,0,0.14); color: var(--cbn-orange); font-size: 15px; flex: none; }
  .cbn-mp { margin: 0 0 12px; color: rgba(255,255,255,0.55); font-size: 13px; line-height: 1.45; }
  .cbn-ml { list-style: none; margin: 0; padding: 0; }
  .cbn-mc { display: flex; align-items: center; gap: 10px; padding: 7px 9px; border-radius: 9px; text-decoration: none !important; color: rgba(255,255,255,0.86) !important; transition: background .16s; }
  .cbn-mc:hover { background: rgba(255,165,0,0.09); color: #fff !important; }
  .cbn-mc[aria-current="page"] { background: rgba(255,165,0,0.12); }
  .cbn-mc-ic { width: 26px; height: 26px; border-radius: 7px; display: grid; place-items: center; font-size: 12px; color: var(--cbn-orange); background: rgba(255,165,0,0.1); flex: none; }
  .cbn-mc-tx { display: flex; flex-direction: column; min-width: 0; flex: 1; }
  .cbn-mc-name { font-size: 14px; font-weight: 700; line-height: 1.25; }
  .cbn-mc-desc { font-size: 11.5px; font-weight: 500; color: rgba(255,255,255,0.45); line-height: 1.3; margin-top: 1px; }
  .cbn-mc-tag { flex: none; font-size: 9px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #ffa500; border: 1px solid rgba(255,165,0,0.35); border-radius: 4px; padding: 1px 5px; line-height: 1.4; }
  .cbn-more { display: inline-block; margin: 10px 9px 0; font-size: 12px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: rgba(255,165,0,0.85) !important; text-decoration: none !important; }
  .cbn-more:hover { color: #fff !important; }
  .cbn-groups { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px 18px; margin-top: 14px; }
  .cbn-g h4 { margin: 0 0 4px 9px; font-family: "Dosis", sans-serif; font-size: 10.5px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,165,0,0.55); }
  .cbn-mega-foot { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px 20px; padding: 12px 24px; border-top: 1px solid rgba(255,255,255,0.06); background: rgba(255,255,255,0.02); border-radius: 0 0 16px 16px; }
  .cbn-mega-foot a { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 700; color: rgba(255,255,255,0.8) !important; text-decoration: none !important; }
  .cbn-mega-foot a:hover { color: var(--cbn-orange) !important; }
  @media (max-width: 1260px) and (min-width: 1101px) { .cbn-groups { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

  .cbn-link, .cbn-dropdown-trigger, .cbn-challenge-link { white-space: nowrap; }
  @media (max-width: 1280px) and (min-width: 1101px) {
    .cbn-link, .cbn-dropdown-trigger, .cbn-challenge-link { padding: 6px 8px; letter-spacing: 1.1px; }
    .cbn-btn { padding: 8px 11px; font-size: 11px; letter-spacing: 1px; }
    .cbn-new-badge { display: none; }
  }

  /* mobile accordion */
  .cbn-acc > summary { list-style: none; cursor: pointer; justify-content: space-between; }
  .cbn-acc > summary::-webkit-details-marker { display: none; }
  .cbn-acc > summary::after { content: ""; width: 8px; height: 8px; border-right: 2px solid rgba(255,165,0,0.8); border-bottom: 2px solid rgba(255,165,0,0.8); transform: rotate(45deg); transition: transform .2s; margin-left: 12px; flex: none; }
  .cbn-acc[open] > summary::after { transform: rotate(-135deg); }
  .cbn-acc-body { padding: 0 0 8px; background: rgba(255,255,255,0.02); }
  .cbn-acc2 > summary { font-size: 12.5px; padding: 12px 24px 12px 38px; display: flex; align-items: center; color: var(--cbn-text); font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; }
  .cbn-acc2 > summary small { margin-left: 8px; color: rgba(255,165,0,0.7); font-size: 10px; letter-spacing: 1px; }
  .cbn-acc2 .cbn-mobile-store-link { padding-left: 52px; font-size: 13px; text-transform: none; letter-spacing: .2px; font-weight: 600; }
  .cbn-acc-body > .cbn-mobile-store-link { padding-left: 38px; }
  .cbn-acc2 .cbn-mobile-section { padding-left: 52px; margin-top: 8px; }
  .cbn-drawer { max-height: calc(100vh - var(--cbn-height)); overflow-x: hidden; overflow-y: auto; -webkit-overflow-scrolling: touch; }
  @media (prefers-reduced-motion: reduce) { .cbn-mega, .cbn-acc > summary::after { transition: none; } }


  /* ── readability and comfort (v3) ── */
  .cbn-inner { max-width: 1320px; }
  .cbn-link, .cbn-dropdown-trigger, .cbn-challenge-link { font-size: 12.5px; letter-spacing: 1.1px; padding: 8px 12px; }
  .cbn-link::after, .cbn-dropdown-trigger::after, .cbn-challenge-link::after { left: 12px; right: 12px; bottom: 2px; height: 2px; border-radius: 2px; }
  .cbn-btn { font-size: 12.5px; letter-spacing: 1.2px; padding: 10px 18px; border-radius: 8px; }
  .cbn-btn svg { flex: none; }
  .cbn-btn--fill svg { transition: transform .2s; }
  .cbn-btn--fill:hover svg { transform: translateX(3px); }
  .cbn-links { gap: 2px; }
  .cbn-chevron { font-size: 0; display: inline-flex; align-items: center; color: rgba(255,165,0,0.75); }
  .cbn-mega-toggle { width: 24px; height: 30px; }
  .cbn-mc-ic svg, .cbn-mh-ic svg, .cbn-dd-icon svg, .cbn-ms-ic svg { width: 1em; height: 1em; }
  .cbn-dd-icon { color: #fff; font-size: 18px; }
  .cbn-dd-name { font-size: 14px; } .cbn-dd-desc { font-size: 12px; color: rgba(255,255,255,0.5); }
  .cbn-dropdown-label { font-size: 10px; }
  .cbn-ms-ic { display: inline-grid; place-items: center; color: var(--cbn-orange); font-size: 16px; }
  .cbn-new-badge { font-size: 8.5px; padding: 3px 6px; }
  .cbn-skip { position: absolute; left: 12px; top: -60px; z-index: 2000; padding: 10px 16px; background: var(--cbn-orange); color: #0a0a0f !important; font-weight: 800; border-radius: 0 0 8px 8px; text-decoration: none !important; transition: top .15s; }
  .cbn-skip:focus { top: 0; }
  .cbn-bar a:focus-visible, .cbn-bar button:focus-visible, .cbn-bar input:focus-visible { outline: 2px solid var(--cbn-orange); outline-offset: 2px; }

  .cbn-msearch { position: relative; display: flex; align-items: center; gap: 10px; padding: 14px 24px; border-bottom: 1px solid rgba(255,255,255,0.06); color: rgba(255,165,0,0.8); }
  .cbn-msearch input { flex: 1; min-width: 0; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12); border-radius: 10px; color: #fff; padding: 10px 14px; font: 600 14px "Dosis", sans-serif; }
  .cbn-msearch input::placeholder { color: rgba(255,255,255,0.4); }
  .cbn-mnone { font-size: 13px; color: rgba(255,255,255,0.65); white-space: nowrap; } .cbn-mnone a { color: var(--cbn-orange); }
  .cbn-mc-name { font-size: 14.5px; } .cbn-mc-desc { font-size: 12px; color: rgba(255,255,255,0.5); }
  .cbn-more, .cbn-mega-foot a { display: inline-flex; align-items: center; gap: 6px; }

  .cbn-m-right { display: flex; align-items: center; gap: 10px; }
  .cbn-m-enroll { display: none; padding: 9px 16px; border-radius: 8px; background: var(--cbn-orange); color: #0a0a0f !important; font: 800 12.5px "Dosis", sans-serif; letter-spacing: 1.2px; text-transform: uppercase; text-decoration: none !important; }
  .cbn-toggle { width: 44px; height: 44px; border-radius: 10px; }
  .cbn-mobile-link, .cbn-mobile-challenge { font-size: 15px; padding: 15px 24px; }
  .cbn-mobile-store-link { font-size: 14px; padding: 13px 24px; }
  .cbn-mobile-section { font-size: 10px; color: rgba(255,165,0,0.6); }
  .cbn-mobile-top { padding-top: 14px; padding-bottom: 8px; }
  .cbn-mobile-actions, .cbn-mobile-actions * { box-sizing: border-box; }
  .cbn-quick { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .cbn-quick a { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.16); color: #fff !important; text-decoration: none !important; font: 700 14px "Dosis", sans-serif; background: rgba(255,255,255,0.04); }
  .cbn-quick a:first-child { border-color: rgba(37,211,102,0.5); color: #25d366 !important; }
  @media (max-width: 1100px) { .cbn-m-enroll { display: inline-flex; } }
  @media (max-width: 360px) { .cbn-m-enroll { display: none; } }
  @media (max-width: 1320px) and (min-width: 1101px) {
    .cbn-btn-t { display: none; }
    .cbn-actions .cbn-btn:not(.cbn-btn--fill) { padding: 10px 12px; }
  }
  @media (max-width: 1260px) and (min-width: 1101px) {
    .cbn-link, .cbn-dropdown-trigger, .cbn-challenge-link { font-size: 12px; letter-spacing: .8px; padding: 8px 8px; }
  }

  @keyframes cbn-drop { from{opacity:0;transform:translateX(-50%) translateY(-8px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }
  @keyframes cbn-badge-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.7;transform:scale(0.97)} }
  @keyframes cbn-dot-blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

  @media (max-width: 1100px) {
    .cbn-links, .cbn-actions { display: none; }
    .cbn-toggle { display: flex; }
  }
  @media (min-width: 1101px) {
    .cbn-toggle, .cbn-overlay, .cbn-drawer { display: none !important; }
  }
`;

/* ── Store dropdown items ── */
const STORE_ITEMS = [
  { path:"/products", icon:<LuShoppingBag aria-hidden="true" strokeWidth={1.8}/>, iconBg:"rgba(255,165,0,0.12)", name:"All Products", desc:"Browse our full store" },
  { path:"/products?cat=E-Book", icon:<LuBookOpen aria-hidden="true" strokeWidth={1.8}/>, iconBg:"rgba(0,212,255,0.1)", name:"E-Books", desc:"Python, Web Dev, Data Science" },
  { path:"/products?cat=Robotics+Kit", icon:<LuCpu aria-hidden="true" strokeWidth={1.8}/>, iconBg:"rgba(168,85,247,0.1)", name:"Robotics Kits", desc:"Arduino, Raspberry Pi & more" },
];

const ICONS = { robot: LuBot, game: LuGamepad2, code: LuCode, megaphone: LuMegaphone, shield: LuShieldCheck, cogs: LuSettings, brain: LuBrain, chart: LuTrendingUp, chip: LuCpu, mobile: LuSmartphone, database: LuDatabase, link: LuLink, file: LuFileText, palette: LuPalette };
const CIcon = ({ name }) => { const I = ICONS[name] || LuBookOpen; return <I aria-hidden="true" focusable="false" strokeWidth={1.8} />; };
const waHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi CodeBuild Academy, I need help choosing a course.")}`;

/* One course link. Real <a href> with descriptive text, so crawlers can follow it. */
function CourseLink({ c, blurb, current, onGo, cls = "cbn-mc" }) {
  const href = courseHref(c);
  return (
    <li>
      <Link to={href} className={cls} onClick={onGo} aria-current={current === href ? "page" : undefined}>
        <span className="cbn-mc-ic"><CIcon name={c.icon} /></span>
        <span className="cbn-mc-tx">
          <span className="cbn-mc-name">{c.menuName || c.name}</span>
          {blurb && c.blurb && <span className="cbn-mc-desc">{c.blurb}</span>}
        </span>
        {c.tag && <span className="cbn-mc-tag">{c.tag}</span>}
      </Link>
    </li>
  );
}

function NavigationBar() {
  const { MENU_KIDS: KIDS_COURSES, MENU_GROUPS: ADULT_GROUPS, menu: M } = useCatalog();
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [isMobile,    setIsMobile]    = useState(false);
  const [storeOpen,   setStoreOpen]   = useState(false);
  const [cHover, setCHover] = useState(false);
  const [cPinned, setCPinned] = useState(false);
  const coursesRef = useRef(null), cTimer = useRef(0), cToggleRef = useRef(null);
  const coursesOpen = cHover || cPinned;
  const closeCourses = () => { clearTimeout(cTimer.current); setCHover(false); setCPinned(false); };
  const [cq, setCq] = useState('');
  const storeRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 1101;
      setIsMobile(mobile);
      if (!mobile) { setMobileOpen(false); setStoreOpen(false); } else { setCHover(false); setCPinned(false); }
    };
    const onScroll = () => setScrolled(window.scrollY > 10);
    onResize();
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll);
    return () => { window.removeEventListener('resize', onResize); window.removeEventListener('scroll', onScroll); };
  }, []);

  // Lock page scroll while the phone menu is open, and let Escape close menus
  useEffect(() => {
    document.body.style.overflow = (mobileOpen && isMobile) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen, isMobile]);
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') { setMobileOpen(false); setStoreOpen(false); } };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, []);
  useEffect(() => { if (!coursesOpen) setCq(''); }, [coursesOpen]);

  useEffect(() => { setMobileOpen(false); setStoreOpen(false); closeCourses(); }, [location.pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  // Close dropdown when clicking outside
  useEffect(() => {
    const fn = (e) => {
      if (storeRef.current && !storeRef.current.contains(e.target)) setStoreOpen(false);
      if (coursesRef.current && !coursesRef.current.contains(e.target)) { setCHover(false); setCPinned(false); }
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const navLinks = [
    { path:"/offeredcourses", text:"Courses"  },
    { path:"/aboutus",        text:"About Us" },
    { path:"/contactus",      text:"Contact"  },
    { path:"/blog",           text:"Blog"     },
  ];

  const qn = cq.trim().toLowerCase();
  const hit = (c) => !qn || ((c.menuName || '') + ' ' + c.name + ' ' + (c.blurb || '')).toLowerCase().includes(qn);
  const fKids = KIDS_COURSES.filter(hit);
  const fGroups = ADULT_GROUPS.map(g => ({ ...g, courses: g.courses.filter(hit) })).filter(g => g.courses.length);
  const skip = (e) => { e.preventDefault(); const m = document.querySelector('main') || document.getElementById('root'); if (m) { m.setAttribute('tabindex', '-1'); m.focus(); m.scrollIntoView(); } };

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path.split("?")[0]);
  const isStoreActive = location.pathname === "/products";
  const onCourses = location.pathname.startsWith('/courses') || location.pathname.startsWith('/offeredcourses') || location.pathname.startsWith('/ai-kids-enroll');

  return (
    <>
      <style>{css}</style>

      <AnimatePresence>
        {mobileOpen && isMobile && (
          <motion.div className="cbn-overlay"
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            transition={{duration:0.2}} onClick={()=>setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      <nav className={`cbn-bar${scrolled?' cbn-scrolled':''}`}>
        <a href="#main" className="cbn-skip" onClick={skip}>Skip to main content</a>
        <div className="cbn-inner">

          {/* Brand */}
          <Link to="/" className="cbn-brand">
            <motion.div className="cbn-logo-wrap" whileHover={{rotate:8,scale:1.05}} transition={{type:'spring',stiffness:300}}>
              <img src={logo} alt="CodeBuild" className="cbn-logo"/>
            </motion.div>
            <span className="cbn-brand-name">Code<em>Build</em></span>
          </Link>

          {/* Desktop nav */}
          {!isMobile && (
            <nav className="cbn-links">
              {navLinks.map(link=>(
                link.path === "/offeredcourses" ? (
                  <div key={link.path} className="cbn-courses" ref={coursesRef}
                    onMouseEnter={()=>{ clearTimeout(cTimer.current); setCHover(true); }}
                    onMouseLeave={()=>{ clearTimeout(cTimer.current); cTimer.current = setTimeout(()=>setCHover(false), 180); }}
                    onKeyDown={(e)=>{ if (e.key === "Escape") { closeCourses(); cToggleRef.current && cToggleRef.current.focus(); } }}
                    onBlur={(e)=>{ if (!e.currentTarget.contains(e.relatedTarget)) setCPinned(false); }}
                  >
                    <Link to="/offeredcourses" className={`cbn-link${onCourses?' cbn-active':''}`}>{M.coursesLabel}</Link>
                    <button type="button" ref={cToggleRef} className="cbn-mega-toggle"
                      aria-expanded={coursesOpen} aria-controls="cbn-mega" aria-label="Show the courses menu"
                      onClick={()=>{ if (coursesOpen) closeCourses(); else setCPinned(true); }}>
                      <span className={`cbn-chevron${coursesOpen?' open':''}`} aria-hidden="true"><LuChevronDown size={15} strokeWidth={2.2}/></span>
                    </button>

                    {/* Always in the page, so search engines can follow every course link */}
                    <div id="cbn-mega" className={`cbn-mega${coursesOpen?' open':''}`}>
                      <nav aria-label="Courses">
                        <div className="cbn-msearch">
                          <LuSearch aria-hidden="true" size={17}/>
                          <input type="search" value={cq} onChange={(e)=>setCq(e.target.value)} placeholder="Find a course, e.g. Python, AI, Web" aria-label="Search courses" autoComplete="off"/>
                          {qn && fKids.length===0 && fGroups.length===0 && <span className="cbn-mnone">No match. <Link to="/courses" onClick={closeCourses}>See all courses</Link></span>}
                        </div>
                        <div className="cbn-mega-in">
                          <section className="cbn-mk" aria-labelledby="cbn-kids-h">
                            <h3 className="cbn-mh" id="cbn-kids-h">
                              <Link to={hubHref("kids")}>
                                <span className="cbn-mh-ic"><LuBaby aria-hidden="true" strokeWidth={1.8}/></span>
                                <span>{M.kidsTitle}<small>{M.kidsSub}</small></span>
                              </Link>
                            </h3>
                            <p className="cbn-mp">{M.kidsIntro}</p>
                            <ul className="cbn-ml">
                              {fKids.map(c=><CourseLink key={c.slug} c={c} blurb current={location.pathname} onGo={closeCourses}/>)}
                            </ul>
                            <Link to={hubHref("kids")} className="cbn-more" onClick={closeCourses}>All {M.kidsTitle.toLowerCase()} <LuArrowRight aria-hidden="true" size={13}/></Link>
                          </section>

                          <section className="cbn-ma" aria-labelledby="cbn-adults-h">
                            <h3 className="cbn-mh" id="cbn-adults-h">
                              <Link to={hubHref("adults")}>
                                <span className="cbn-mh-ic"><LuGraduationCap aria-hidden="true" strokeWidth={1.8}/></span>
                                <span>{M.adultsTitle}<small>{M.adultsSub}</small></span>
                              </Link>
                            </h3>
                            <p className="cbn-mp">{M.adultsIntro}</p>
                            <div className="cbn-groups">
                              {fGroups.map(g=>(
                                <div className="cbn-g" key={g.group}>
                                  <h4>{g.group}</h4>
                                  <ul className="cbn-ml">
                                    {g.courses.map(c=><CourseLink key={c.slug} c={c} current={location.pathname} onGo={closeCourses}/>)}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </section>
                        </div>
                        <div className="cbn-mega-foot">
                          <Link to="/courses" onClick={closeCourses}>{M.allLabel} <LuArrowRight aria-hidden="true" size={15}/></Link>
                          <a href={waHref} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true"/> {M.helpLabel}</a>
                        </div>
                      </nav>
                    </div>
                  </div>
                ) : (
                  <Link key={link.path} to={link.path}
                    className={`cbn-link${isActive(link.path)?' cbn-active':''}`}>
                    {link.text}
                  </Link>
                )
              ))}

              {/* Store dropdown */}
              <div className="cbn-dropdown-wrap" ref={storeRef}>
                <button
                  className={`cbn-dropdown-trigger${storeOpen?' open':''}${isStoreActive?' open':''}`}
                  onClick={()=>setStoreOpen(o=>!o)} aria-expanded={storeOpen} aria-haspopup="true"
                >
                  Store
                  <span className={`cbn-chevron${storeOpen?' open':''}`} aria-hidden="true"><LuChevronDown size={14} strokeWidth={2.2}/></span>
                </button>

                <AnimatePresence>
                  {storeOpen && (
                    <motion.div className="cbn-dropdown"
                      initial={{opacity:0,y:-6,scale:0.97}}
                      animate={{opacity:1,y:0,scale:1}}
                      exit={{opacity:0,y:-6,scale:0.97}}
                      transition={{duration:0.18,ease:[0.22,1,0.36,1]}}
                    >
                      <span className="cbn-dropdown-label">CodeBuild Store</span>
                      {STORE_ITEMS.map(item=>(
                        <Link key={item.path} to={item.path.split("?")[0]}
                          className={`cbn-dropdown-item${isActive(item.path.split("?")[0])?' active':''}`}
                          onClick={()=>setStoreOpen(false)}
                        >
                          <div className="cbn-dd-icon" style={{background:item.iconBg}}>
                            {item.icon}
                          </div>
                          <div className="cbn-dd-text">
                            <div className="cbn-dd-name">{item.name}</div>
                            <div className="cbn-dd-desc">{item.desc}</div>
                          </div>
                        </Link>
                      ))}
                      <div className="cbn-dropdown-divider"/>
                      <Link to="/products" className="cbn-dropdown-item" onClick={()=>setStoreOpen(false)}
                        style={{justifyContent:"center"}}>
                        <span style={{fontSize:10,fontWeight:800,letterSpacing:1.5,textTransform:"uppercase",color:"rgba(255,165,0,0.6)"}}>
                          View All Products →
                        </span>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Daily Challenge */}
              <Link to="/daily-challenge"
                className={`cbn-challenge-link${isActive('/daily-challenge')?' cbn-active':''}`}>
                Daily Challenge
                <span className="cbn-new-badge">
                  <span className="cbn-new-badge-dot"/>LIVE
                </span>
              </Link>
            </nav>
          )}

          {/* Desktop action buttons */}
          {!isMobile && (
            <div className="cbn-actions">
              <Link to="/Certificate-verification" className="cbn-btn" title="Verify Certificate" aria-label="Verify Certificate">
                <LuBadgeCheck size={16} strokeWidth={2} aria-hidden="true"/> <span className="cbn-btn-t">Verify Certificate</span>
              </Link>
              <Link to="/" className="cbn-btn cbn-btn--fill">
                Enroll Now <LuArrowRight size={16} strokeWidth={2.2} aria-hidden="true"/>
              </Link>
            </div>
          )}

          {/* Mobile toggle */}
          {isMobile && (
            <div className="cbn-m-right"><Link to="/" className="cbn-m-enroll">Enroll</Link>
            <button className="cbn-toggle" onClick={()=>setMobileOpen(o=>!o)} aria-label={mobileOpen?"Close menu":"Open menu"} aria-expanded={mobileOpen} aria-controls="cbn-drawer">
              {mobileOpen ? <LuX color="#ffa500" size={22} aria-hidden="true"/> : <LuMenu color="#ffa500" size={22} aria-hidden="true"/>}
            </button></div>
          )}
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && isMobile && (
            <motion.div className="cbn-drawer" id="cbn-drawer"
              initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}
              exit={{opacity:0,height:0}} transition={{duration:0.28,ease:[0.22,1,0.36,1]}}
            >
              <div className="cbn-drawer-inner">
                <div className="cbn-mobile-actions cbn-mobile-top">
                  <Link to="/" className="cbn-btn cbn-btn--fill cbn-btn--mobile">Enroll Now <LuArrowRight size={16} strokeWidth={2.2} aria-hidden="true"/></Link>
                  <div className="cbn-quick">
                    <a href={waHref} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true"/> WhatsApp</a>
                    <a href="tel:+923284452954"><LuPhone aria-hidden="true" size={16}/> Call</a>
                  </div>
                </div>
                {navLinks.map((link,i)=>(
                  <motion.div key={link.path}
                    initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}}
                    transition={{delay:i*0.06+0.05}}
                  >
                    {link.path === "/offeredcourses" ? (
                      <details className="cbn-acc">
                        <summary className={`cbn-mobile-link${onCourses?' cbn-active':''}`}>{M.coursesLabel}</summary>
                        <div className="cbn-acc-body">
                          <Link to="/courses" className="cbn-mobile-store-link">{M.allLabel}</Link>
                          <details className="cbn-acc cbn-acc2">
                            <summary>{M.kidsTitle} <small>{M.kidsSub}</small></summary>
                            <Link to={hubHref("kids")} className="cbn-mobile-store-link">All {M.kidsTitle.toLowerCase()}</Link>
                            {KIDS_COURSES.map(c=>(
                              <Link key={c.slug} to={courseHref(c)} className="cbn-mobile-store-link">{c.menuName || c.name}</Link>
                            ))}
                          </details>
                          <details className="cbn-acc cbn-acc2">
                            <summary>{M.adultsTitle} <small>{M.adultsSub.replace("Ages ","").replace(" and above","+")}</small></summary>
                            <Link to={hubHref("adults")} className="cbn-mobile-store-link">All {M.adultsTitle.toLowerCase()}</Link>
                            {ADULT_GROUPS.map(g=>(
                              <div key={g.group}>
                                <div className="cbn-mobile-section">{g.group}</div>
                                {g.courses.map(c=>(
                                  <Link key={c.slug} to={courseHref(c)} className="cbn-mobile-store-link">{c.menuName || c.name}</Link>
                                ))}
                              </div>
                            ))}
                          </details>
                        </div>
                      </details>
                    ) : (
                      <Link to={link.path} className={`cbn-mobile-link${isActive(link.path)?' cbn-active':''}`}>
                        {link.text}
                      </Link>
                    )}
                  </motion.div>
                ))}

                {/* Store section in mobile */}
                <motion.div initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}} transition={{delay:0.28}}>
                  <div className="cbn-mobile-section">Store</div>
                  {STORE_ITEMS.map(item=>(
                    <Link key={item.path} to={item.path.split("?")[0]}
                      className={`cbn-mobile-store-link${isActive(item.path.split("?")[0])?' cbn-active':''}`}>
                      <span className="cbn-ms-ic">{item.icon}</span>
                      {item.name}
                    </Link>
                  ))}
                </motion.div>

                {/* Daily Challenge */}
                <motion.div initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}} transition={{delay:0.35}}>
                  <Link to="/daily-challenge"
                    className={`cbn-mobile-challenge${isActive('/daily-challenge')?' cbn-active':''}`}>
                    <div className="cbn-mobile-challenge-left">
                      Daily Challenge
                    </div>
                    <span className="cbn-new-badge"><span className="cbn-new-badge-dot"/>LIVE</span>
                  </Link>
                </motion.div>

                <div className="cbn-mobile-divider"/>

                <motion.div className="cbn-mobile-actions" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.4}}>
                  <Link to="/Certificate-verification" className="cbn-btn cbn-btn--mobile"><LuBadgeCheck size={16} strokeWidth={2} aria-hidden="true"/> Verify Certificate</Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}

export default NavigationBar;