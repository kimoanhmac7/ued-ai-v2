import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const logoPath = path.join(rootDir, 'public/assets/aistudio/image_c058a29c.png');
const campusPath = path.join(rootDir, 'public/assets/aistudio/image_64c596b6.png');
const tl01Path = path.join(rootDir, 'public/assets/aistudio/TL01--Ch__ng_tr_nh_T_ng_Th__39adf9ca.pdf');
const tl02Path = path.join(rootDir, 'public/assets/aistudio/TL02_-Ch__ng_tr_nh_GDPT_m_n_Tin_H_c_0cde1d10.pdf');
const tl03Path = path.join(rootDir, 'public/assets/aistudio/TL03-_Ch__ng_tr_nh_GDPT_m_n_C_ng_Ngh__8203157e.pdf');

const logoDataUri = `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}`;
const campusDataUri = `data:image/png;base64,${fs.readFileSync(campusPath).toString('base64')}`;
const tl01Base64 = fs.readFileSync(tl01Path).toString('base64');
const tl02Base64 = fs.readFileSync(tl02Path).toString('base64');
const tl03Base64 = fs.readFileSync(tl03Path).toString('base64');

const html = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>UED AI — Trợ lý truy vấn và phân tích CTGDPT 2018 môn Tin học &amp; Công nghệ tiểu học</title>
  <meta name="description" content="Trợ lý truy vấn và phân tích Chương trình giáo dục phổ thông 2018 môn Tin học và Công nghệ cấp tiểu học. Sản phẩm nghiên cứu học phần của sinh viên Trường Đại học Sư phạm – Đại học Đà Nẵng." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap" rel="stylesheet" />
  <style>
    :root {
      --ued-blue: #164B82;
      --ued-navy: #102B46;
      --ued-gold: #D9A62E;
      --ued-red: #D71920;
      --ued-cream: #F7F6F2;
      --ued-white: #FFFFFF;
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      font-family: 'Be Vietnam Pro', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      scroll-behavior: smooth;
      scroll-padding-top: 72px;
      color: var(--ued-navy);
      background-color: var(--ued-white);
      -webkit-font-smoothing: antialiased;
    }

    body {
      background-color: var(--ued-white);
      color: var(--ued-navy);
      line-height: 1.6;
      overflow-x: clip;
    }

    img {
      display: block;
      max-width: 100%;
    }

    button {
      font-family: inherit;
      cursor: pointer;
      border: 0;
      background: none;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    .container {
      width: 100%;
      max-width: 1280px;
      margin: 0 auto;
      padding-left: 16px;
      padding-right: 16px;
    }

    @media (min-width: 640px) {
      .container { padding-left: 24px; padding-right: 24px; }
    }

    @media (min-width: 1024px) {
      .container { padding-left: 32px; padding-right: 32px; }
    }

    .tabular-nums {
      font-variant-numeric: tabular-nums;
    }

    /* 1. Top Utility Bar (always unscaled) */
    .top-bar {
      width: 100%;
      background: var(--ued-navy);
      color: var(--ued-white);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .top-bar-inner {
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .top-bar-uni {
      font-size: 10.5px;
      font-weight: 500;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.95);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .top-bar-right {
      display: flex;
      align-items: center;
      gap: 16px;
      flex-shrink: 0;
    }

    .top-bar-slogan {
      display: none;
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--ued-gold);
      white-space: nowrap;
    }

    @media (min-width: 640px) {
      .top-bar-uni { font-size: 11.5px; }
    }

    @media (min-width: 1280px) {
      .top-bar-slogan { display: inline-block; }
    }

    .zoom-toolbar {
      display: flex;
      align-items: center;
      height: 24px;
      border: 1px solid rgba(255, 255, 255, 0.22);
      background: rgba(255, 255, 255, 0.06);
    }

    .zoom-btn {
      width: 24px;
      height: 100%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: rgba(255, 255, 255, 0.92);
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .zoom-btn:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.16);
      color: var(--ued-gold);
    }

    .zoom-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    .zoom-btn.reset {
      color: var(--ued-gold);
      border-left: 1px solid rgba(255, 255, 255, 0.16);
    }

    .zoom-value {
      padding: 0 8px;
      min-width: 42px;
      text-align: center;
      font-size: 11px;
      font-weight: 700;
      color: rgba(255, 255, 255, 0.95);
      border-left: 1px solid rgba(255, 255, 255, 0.16);
      border-right: 1px solid rgba(255, 255, 255, 0.16);
      line-height: 1;
      user-select: none;
    }

    /* 2. Sticky Header */
    .main-header {
      position: sticky;
      top: 0;
      z-index: 50;
      width: 100%;
      background: var(--ued-white);
      border-bottom: 1px solid rgba(16, 43, 70, 0.12);
      box-shadow: 0 1px 6px rgba(16, 43, 70, 0.05);
    }

    .header-inner {
      height: 58px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }

    .brand-logo {
      width: 36px;
      height: 36px;
      object-fit: contain;
      flex-shrink: 0;
    }

    @media (min-width: 640px) {
      .brand-logo { width: 40px; height: 40px; }
    }

    .brand-name {
      font-size: 18px;
      font-weight: 800;
      letter-spacing: -0.02em;
      text-transform: uppercase;
      color: var(--ued-blue);
      white-space: nowrap;
    }

    .desktop-nav {
      display: none;
      align-items: center;
      gap: 20px;
    }

    @media (min-width: 1024px) {
      .desktop-nav { display: flex; }
    }

    .nav-item-wrap {
      position: relative;
    }

    .nav-link {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px 0;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      color: rgba(16, 43, 70, 0.85);
      white-space: nowrap;
      transition: color 0.15s ease;
    }

    .nav-link:hover,
    .nav-link.active {
      color: var(--ued-blue);
    }

    .nav-link::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: var(--ued-gold);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.2s ease;
    }

    .nav-link.active::after {
      transform: scaleX(1);
    }

    .nav-dropdown {
      display: none;
      position: absolute;
      right: 0;
      top: 100%;
      padding-top: 4px;
      width: 288px;
      z-index: 60;
    }

    .nav-item-wrap:hover .nav-dropdown,
    .nav-item-wrap:focus-within .nav-dropdown {
      display: block;
    }

    .nav-dropdown-panel {
      background: var(--ued-white);
      border: 1px solid rgba(16, 43, 70, 0.15);
      box-shadow: 0 10px 24px rgba(16, 43, 70, 0.12);
      padding: 6px 0;
    }

    .nav-dropdown-head {
      padding: 6px 16px;
      border-bottom: 1px solid rgba(16, 43, 70, 0.08);
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: rgba(16, 43, 70, 0.5);
    }

    .nav-dropdown-btn {
      width: 100%;
      text-align: left;
      padding: 8px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 12.5px;
      font-weight: 500;
      color: var(--ued-navy);
      transition: background-color 0.15s ease;
    }

    .nav-dropdown-btn:hover {
      background: var(--ued-cream);
    }

    .nav-dropdown-status {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: rgba(22, 75, 130, 0.75);
      flex-shrink: 0;
    }

    .hamburger-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      color: var(--ued-navy);
    }

    @media (min-width: 1024px) {
      .hamburger-btn { display: none; }
    }

    .mobile-drawer {
      display: none;
      border-top: 1px solid rgba(16, 43, 70, 0.1);
      background: var(--ued-white);
      padding: 8px 16px 16px;
    }

    .mobile-drawer.open {
      display: block;
    }

    .mobile-nav-link {
      display: block;
      padding: 11px 0;
      font-size: 13px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--ued-navy);
      border-bottom: 1px solid rgba(16, 43, 70, 0.08);
    }

    .mobile-nav-link.active {
      color: var(--ued-blue);
    }

    /* 3. Hero Banner (compact 30% text top / 70% campus photo bottom) */
    .hero {
      width: 100%;
      background: var(--ued-blue);
    }

    .hero-top {
      background: var(--ued-blue);
      color: var(--ued-white);
      text-align: center;
      padding: 20px 16px;
    }

    @media (min-width: 640px) {
      .hero-top { padding: 24px 24px; }
    }

    @media (min-width: 1024px) {
      .hero-top { padding: 28px 32px; }
    }

    .hero-top-inner {
      max-width: 1280px;
      margin: 0 auto;
    }

    .hero-kicker {
      color: var(--ued-gold);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }

    @media (min-width: 640px) {
      .hero-kicker { font-size: 12px; }
    }

    .hero-title {
      margin-top: 8px;
      color: var(--ued-white);
      font-size: 22px;
      font-weight: 800;
      line-height: 1.12;
      letter-spacing: 0.015em;
      text-transform: uppercase;
    }

    .hero-title-line {
      display: block;
    }

    @media (min-width: 640px) {
      .hero-title { font-size: 32px; }
    }

    @media (min-width: 768px) {
      .hero-title { font-size: 38px; }
      .hero-title-line { white-space: nowrap; }
    }

    @media (min-width: 1024px) {
      .hero-title { font-size: 42px; }
    }

    @media (min-width: 1280px) {
      .hero-title { font-size: 46px; }
    }

    .hero-desc {
      margin: 10px auto 0;
      max-width: 760px;
      font-size: 13.5px;
      color: rgba(255, 255, 255, 0.92);
      line-height: 1.5;
    }

    @media (min-width: 640px) {
      .hero-desc { font-size: 14.5px; }
    }

    @media (min-width: 1024px) {
      .hero-desc { font-size: 15px; }
    }

    .hero-cta-wrap {
      margin-top: 16px;
    }

    .hero-cta {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--ued-gold);
      color: var(--ued-navy);
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 10px 24px;
      transition: background-color 0.15s ease;
    }

    .hero-cta:hover {
      background: #e5b53d;
    }

    .hero-image-wrap {
      width: 100%;
      overflow: hidden;
      background: var(--ued-cream);
    }

    .hero-image {
      width: 100%;
      height: 240px;
      object-fit: cover;
      object-position: 50% 76%;
    }

    @media (min-width: 640px) {
      .hero-image { height: 380px; }
    }

    @media (min-width: 768px) {
      .hero-image { height: 460px; }
    }

    @media (min-width: 1024px) {
      .hero-image { height: 520px; }
    }

    @media (min-width: 1280px) {
      .hero-image { height: 560px; }
    }

    /* 4. Quick Access Bar */
    .quick-bar {
      width: 100%;
      background: #F2F2EF;
      border-top: 1px solid rgba(16, 43, 70, 0.12);
      border-bottom: 1px solid rgba(16, 43, 70, 0.12);
      padding: 24px 0;
    }

    @media (min-width: 640px) {
      .quick-bar { padding: 28px 0; }
    }

    .quick-container {
      width: 100%;
      max-width: 1380px;
      margin: 0 auto;
      padding: 0 16px;
    }

    @media (min-width: 640px) {
      .quick-container { padding: 0 24px; }
    }

    @media (min-width: 1024px) {
      .quick-container { padding: 0 32px; }
    }

    .quick-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
      align-items: stretch;
    }

    @media (min-width: 640px) {
      .quick-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
      }
    }

    @media (min-width: 1024px) {
      .quick-grid {
        grid-template-columns: repeat(4, 1fr);
      }
    }

    .quick-item {
      width: 100%;
      height: 100%;
      min-height: 210px;
      padding: 28px 20px;
      border-radius: 7px;
      border: 2.5px solid #102B46;
      box-shadow: 0 6px 16px rgba(16, 43, 70, 0.14);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
    }

    .quick-item.is-blue {
      background: #164B82;
      color: #FFFFFF;
    }

    .quick-item.is-gold {
      background: #E9B638;
      color: #102B46;
    }

    .quick-item:hover {
      transform: translateY(-5px);
      box-shadow: 0 14px 28px rgba(16, 43, 70, 0.24);
    }

    .quick-item.is-blue:hover {
      border-color: #E9B638;
    }

    .quick-item.is-gold:hover {
      border-color: #164B82;
    }

    .quick-icon {
      width: 48px;
      height: 48px;
      transition: transform 0.2s ease;
    }

    .quick-item:hover .quick-icon {
      transform: translateY(-2px);
    }

    .quick-title {
      margin-top: 16px;
      font-size: 18px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.015em;
      line-height: 1.3;
    }

    @media (min-width: 1280px) {
      .quick-title { font-size: 19px; }
    }

    .quick-desc {
      margin-top: 8px;
      font-size: 14.5px;
      line-height: 1.4;
      opacity: 0.92;
    }

    .quick-rule {
      margin-top: 16px;
      width: 40px;
      height: 2px;
      transition: width 0.2s ease;
    }

    .quick-item.is-blue .quick-rule {
      background: rgba(255, 255, 255, 0.9);
    }

    .quick-item.is-gold .quick-rule {
      background: #102B46;
    }

    .quick-item:hover .quick-rule {
      width: 56px;
    }

    .quick-arrow {
      margin-top: 12px;
      display: inline-flex;
      transition: transform 0.2s ease;
    }

    .quick-item:hover .quick-arrow {
      transform: translateX(4px);
    }

    /* Common Section Helpers (compacted ~15-20%) */
    .section-pad {
      padding: 44px 0;
    }

    @media (min-width: 1024px) {
      .section-pad { padding: 64px 0; }
    }

    .section-kicker {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--ued-blue);
    }

    .section-heading {
      margin-top: 8px;
      font-size: 22px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.01em;
      line-height: 1.2;
      color: var(--ued-navy);
      text-wrap: balance;
    }

    @media (min-width: 640px) {
      .section-heading { font-size: 26px; }
    }

    @media (min-width: 1024px) {
      .section-heading { font-size: 30px; }
    }

    .gold-rule {
      margin-top: 14px;
      width: 64px;
      height: 3px;
      background: var(--ued-gold);
    }

    /* 5. Intro Section */
    .intro-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 32px;
      align-items: stretch;
    }

    @media (min-width: 1024px) {
      .intro-grid {
        grid-template-columns: 7fr 5fr;
        gap: 40px;
      }
    }

    .intro-prose {
      margin-top: 20px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      font-size: 15px;
      line-height: 1.7;
      color: rgba(16, 43, 70, 0.85);
      max-width: 660px;
    }

    .intro-meta-grid {
      margin-top: 28px;
      padding-top: 20px;
      border-top: 1px solid rgba(16, 43, 70, 0.12);
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }

    @media (min-width: 640px) {
      .intro-meta-grid { grid-template-columns: repeat(3, 1fr); }
    }

    .meta-k {
      font-size: 10.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: rgba(16, 43, 70, 0.55);
    }

    .meta-v {
      margin-top: 4px;
      font-size: 13.5px;
      font-weight: 600;
      color: var(--ued-navy);
    }

    .placeholder-box {
      background: var(--ued-cream);
      border: 1px solid rgba(16, 43, 70, 0.15);
      padding: 24px;
      min-height: 250px;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
    }

    .placeholder-icon {
      width: 44px;
      height: 44px;
      border: 1px solid rgba(22, 75, 130, 0.25);
      background: var(--ued-white);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--ued-blue);
    }

    .placeholder-title {
      margin-top: 16px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--ued-blue);
    }

    .placeholder-desc {
      margin-top: 6px;
      font-size: 13px;
      color: rgba(16, 43, 70, 0.72);
      max-width: 280px;
    }

    .fig-caption {
      margin-top: 8px;
      font-size: 11.5px;
      font-style: italic;
      color: rgba(16, 43, 70, 0.6);
    }

    /* 6. Curriculum Section */
    .bg-cream-band {
      background: var(--ued-cream);
      border-top: 1px solid rgba(16, 43, 70, 0.1);
    }

    .section-head-split {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding-bottom: 24px;
      border-bottom: 1px solid rgba(16, 43, 70, 0.15);
    }

    @media (min-width: 768px) {
      .section-head-split {
        flex-direction: row;
        align-items: flex-end;
        justify-content: space-between;
      }
    }

    .curriculum-grid {
      margin-top: 32px;
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }

    @media (min-width: 1024px) {
      .curriculum-grid { grid-template-columns: repeat(2, 1fr); }
    }

    .program-panel {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border: 1px solid rgba(16, 43, 70, 0.15);
      background: var(--ued-white);
      color: var(--ued-navy);
    }

    .program-panel.primary {
      background: var(--ued-blue);
      border-color: var(--ued-blue);
      color: var(--ued-white);
    }

    .program-photo-slot {
      height: 170px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      background: var(--ued-cream);
      border-bottom: 1px solid rgba(16, 43, 70, 0.12);
    }

    .program-panel.primary .program-photo-slot {
      background: rgba(16, 43, 70, 0.55);
      border-bottom-color: rgba(255, 255, 255, 0.15);
    }

    .program-body {
      padding: 24px 28px;
    }

    .program-title {
      margin-top: 8px;
      font-size: 21px;
      font-weight: 800;
      text-transform: uppercase;
    }

    .program-list {
      margin-top: 16px;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .program-list li {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 14px;
    }

    .program-bullet {
      margin-top: 8px;
      width: 6px;
      height: 6px;
      background: var(--ued-gold);
      flex-shrink: 0;
    }

    .program-foot {
      padding: 16px 28px 24px;
      border-top: 1px solid rgba(16, 43, 70, 0.1);
    }

    .program-panel.primary .program-foot {
      border-top-color: rgba(255, 255, 255, 0.12);
    }

    .btn-primary-gold {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--ued-gold);
      color: var(--ued-navy);
      padding: 11px 20px;
      font-size: 11.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .btn-primary-blue {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--ued-blue);
      color: var(--ued-white);
      padding: 11px 20px;
      font-size: 11.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    /* 7. Research Process */
    .process-grid {
      margin-top: 36px;
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      position: relative;
    }

    @media (min-width: 768px) {
      .process-grid { grid-template-columns: repeat(2, 1fr); }
    }

    @media (min-width: 1024px) {
      .process-grid { grid-template-columns: repeat(3, 1fr); }
    }

    .step-card {
      background: var(--ued-cream);
      border: 1px solid rgba(16, 43, 70, 0.12);
      padding: 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .step-top {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .step-num {
      width: 44px;
      height: 44px;
      background: var(--ued-blue);
      color: var(--ued-white);
      font-size: 18px;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .step-line {
      flex: 1;
      height: 1px;
      background: rgba(16, 43, 70, 0.2);
    }

    .step-node {
      width: 8px;
      height: 8px;
      border: 1px solid var(--ued-gold);
      background: var(--ued-white);
    }

    .step-phase {
      margin-top: 16px;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--ued-blue);
    }

    .step-title {
      margin-top: 6px;
      font-size: 15.5px;
      font-weight: 700;
      color: var(--ued-navy);
      line-height: 1.4;
    }

    .step-foot {
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px solid rgba(16, 43, 70, 0.1);
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: rgba(16, 43, 70, 0.55);
    }

    /* 8. Ecosystem */
    .eco-group {
      margin-top: 36px;
    }

    .eco-group-head {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding-bottom: 12px;
      border-bottom: 1px solid rgba(16, 43, 70, 0.15);
    }

    @media (min-width: 768px) {
      .eco-group-head {
        flex-direction: row;
        align-items: baseline;
        justify-content: space-between;
      }
    }

    .eco-group-badge {
      display: inline-block;
      background: var(--ued-navy);
      color: var(--ued-gold);
      font-size: 10.5px;
      font-weight: 800;
      letter-spacing: 0.14em;
      padding: 3px 8px;
      margin-right: 10px;
    }

    .eco-group-title {
      display: inline;
      font-size: 17px;
      font-weight: 800;
      text-transform: uppercase;
      color: var(--ued-navy);
    }

    .eco-grid-1 {
      margin-top: 20px;
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }

    @media (min-width: 1024px) {
      .eco-grid-1 { grid-template-columns: 5fr 4fr 3fr; }
    }

    .eco-card {
      text-align: left;
      background: var(--ued-white);
      border: 1px solid rgba(16, 43, 70, 0.12);
      padding: 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: border-color 0.15s ease;
    }

    .eco-card:hover {
      border-color: var(--ued-blue);
    }

    .eco-card.active-card {
      background: var(--ued-blue);
      border-color: var(--ued-blue);
      color: var(--ued-white);
    }

    .eco-grid-2 {
      margin-top: 20px;
      display: grid;
      grid-template-columns: 1fr;
      border: 1px solid rgba(16, 43, 70, 0.12);
      background: rgba(16, 43, 70, 0.12);
      gap: 1px;
    }

    @media (min-width: 768px) {
      .eco-grid-2 { grid-template-columns: repeat(2, 1fr); }
    }

    .eco-cell {
      text-align: left;
      background: var(--ued-white);
      padding: 22px;
    }

    .eco-cell:hover {
      background: #FCFBF8;
    }

    .eco-list {
      margin-top: 20px;
      background: var(--ued-white);
      border: 1px solid rgba(16, 43, 70, 0.12);
    }

    .eco-row {
      width: 100%;
      text-align: left;
      padding: 16px 20px;
      border-bottom: 1px solid rgba(16, 43, 70, 0.1);
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
      align-items: center;
    }

    .eco-row:last-child {
      border-bottom: 0;
    }

    .eco-row:hover {
      background: rgba(247, 246, 242, 0.7);
    }

    @media (min-width: 768px) {
      .eco-row {
        grid-template-columns: 4fr 6fr 2fr;
        gap: 14px;
      }
    }

    /* 9. Researcher */
    .researcher-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 32px;
      align-items: stretch;
    }

    @media (min-width: 1024px) {
      .researcher-grid {
        grid-template-columns: 4fr 8fr;
        gap: 40px;
      }
    }

    .dossier-list {
      margin-top: 24px;
      border-top: 1px solid rgba(16, 43, 70, 0.15);
    }

    .dossier-row {
      padding: 12px 0;
      border-bottom: 1px solid rgba(16, 43, 70, 0.12);
      display: grid;
      grid-template-columns: 1fr;
      gap: 4px;
    }

    @media (min-width: 640px) {
      .dossier-row {
        grid-template-columns: 4fr 8fr;
        gap: 16px;
      }
    }

    .dossier-dt {
      font-size: 11.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: rgba(16, 43, 70, 0.65);
    }

    .dossier-dd {
      font-size: 14.5px;
      font-weight: 600;
      color: var(--ued-navy);
    }

    .dossier-dd.placeholder {
      font-weight: 400;
      font-style: italic;
      color: rgba(16, 43, 70, 0.5);
    }

    /* 10. Footer */
    .footer {
      background: var(--ued-navy);
      color: var(--ued-white);
      border-top: 4px solid var(--ued-gold);
      padding: 44px 0 28px;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 32px;
      padding-bottom: 36px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.15);
    }

    @media (min-width: 768px) {
      .footer-grid { grid-template-columns: 5fr 3fr 4fr; }
    }

    .footer-links {
      margin-top: 14px;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 13.5px;
      color: rgba(255, 255, 255, 0.8);
    }

    .footer-links a:hover {
      color: var(--ued-white);
    }

    .footer-bottom {
      padding-top: 24px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-size: 12px;
      color: rgba(255, 255, 255, 0.85);
    }

    @media (min-width: 1024px) {
      .footer-bottom {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
      }
    }

    /* Back to Top */
    .back-to-top {
      position: fixed;
      right: 24px;
      bottom: 24px;
      z-index: 40;
      width: 42px;
      height: 42px;
      background: var(--ued-blue);
      color: var(--ued-white);
      border: 1px solid var(--ued-gold);
      display: none;
      align-items: center;
      justify-content: center;
      box-shadow: 0 6px 18px rgba(16, 43, 70, 0.22);
    }

    .back-to-top.visible {
      display: flex;
    }

    /* Modal */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 80;
      background: rgba(16, 43, 70, 0.65);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    .modal-backdrop.open {
      display: flex;
    }

    .modal-box {
      width: 100%;
      max-width: 560px;
      max-height: 90vh;
      overflow-y: auto;
      background: var(--ued-white);
      border: 1px solid rgba(16, 43, 70, 0.2);
      box-shadow: 0 24px 48px rgba(16, 43, 70, 0.28);
    }

    .modal-head {
      background: var(--ued-blue);
      color: var(--ued-white);
      padding: 14px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .modal-body {
      padding: 24px;
    }

    /* Scroll reveal */
    .reveal {
      opacity: 0;
      transform: translateY(14px);
      transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1), transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }

    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
      .reveal { opacity: 1; transform: none; transition: none; }
    }

    /* Digital Library View */
    .lib-banner {
      background: var(--ued-blue);
      color: #fff;
      border-bottom: 4px solid var(--ued-gold);
      padding: 32px 0 40px;
    }
    .lib-stats-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
      margin-top: -20px;
    }
    @media (min-width: 768px) {
      .lib-stats-grid { grid-template-columns: repeat(3, 1fr); gap: 20px; }
    }
    .lib-stat-card {
      background: #fff;
      border: 2px solid var(--ued-navy);
      box-shadow: 0 8px 20px rgba(16, 43, 70, 0.12);
      padding: 16px 20px;
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .lib-stat-icon {
      width: 48px;
      height: 48px;
      background: var(--ued-navy);
      color: var(--ued-gold);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      font-weight: 800;
      font-size: 16px;
    }
    .lib-search-box {
      margin-top: 24px;
      background: #fff;
      border: 2px solid var(--ued-navy);
      padding: 18px 20px;
      box-shadow: 0 6px 16px rgba(16, 43, 70, 0.08);
    }
    .lib-search-input {
      width: 100%;
      margin-top: 10px;
      padding: 10px 14px;
      border: 1px solid rgba(16, 43, 70, 0.3);
      background: var(--ued-cream);
      color: var(--ued-navy);
      font-family: inherit;
      font-size: 14px;
    }
    .lib-doc-card {
      background: #fff;
      border: 2px solid var(--ued-navy);
      box-shadow: 0 10px 26px rgba(16, 43, 70, 0.12);
      margin-bottom: 28px;
    }
    .lib-doc-head {
      padding: 14px 24px;
      color: #fff;
      border-bottom: 2px solid var(--ued-navy);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .lib-doc-body {
      padding: 24px;
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }
    @media (min-width: 1024px) {
      .lib-doc-body { grid-template-columns: 220px 1fr; }
    }
    .lib-cover-box {
      aspect-ratio: 210 / 297;
      border: 2px solid var(--ued-navy);
      background: #fff;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 16px;
      text-align: center;
      box-shadow: 0 6px 16px rgba(16, 43, 70, 0.14);
      cursor: pointer;
    }
    .lib-meta-grid {
      margin-top: 14px;
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
      background: rgba(16, 43, 70, 0.05);
      border: 1px solid rgba(16, 43, 70, 0.15);
      padding: 14px;
    }
    @media (min-width: 640px) {
      .lib-meta-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (min-width: 1280px) {
      .lib-meta-grid { grid-template-columns: repeat(4, 1fr); }
    }
    .lib-anchor-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px;
      background: #fff;
      color: var(--ued-navy);
      border: 1px solid rgba(16, 43, 70, 0.35);
      font-size: 12px;
      font-weight: 600;
      margin: 4px 6px 4px 0;
    }
    .lib-anchor-btn:hover {
      background: var(--ued-blue);
      color: #fff;
      border-color: var(--ued-blue);
    }
    .lib-anchor-page {
      padding: 2px 6px;
      background: var(--ued-gold);
      color: var(--ued-navy);
      font-size: 10.5px;
      font-weight: 800;
    }
    .lib-action-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      font-size: 12px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      border: 1px solid var(--ued-navy);
    }
    .pdf-modal-box {
      width: 96vw;
      max-width: 1360px;
      height: 92vh;
      background: #fff;
      border: 2px solid var(--ued-navy);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    /* Page enter transition + Assistant View */
    @keyframes uedPageFadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .ued-page-enter {
      animation: uedPageFadeIn 0.18s cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    @media (prefers-reduced-motion: reduce) {
      .ued-page-enter { animation: none; }
    }
    .ai-layout-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
      align-items: start;
    }
    @media (min-width: 1024px) {
      .ai-layout-grid { grid-template-columns: 28% minmax(0, 1fr); gap: 28px; }
    }
    .ai-panel {
      background: #fff;
      border: 1px solid rgba(16, 43, 70, 0.2);
      box-shadow: 0 6px 18px rgba(16, 43, 70, 0.06);
    }
    .ai-prompt-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
      margin-top: 20px;
    }
    @media (min-width: 768px) {
      .ai-prompt-grid { grid-template-columns: repeat(2, 1fr); }
    }
    .ai-steps-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
      margin-top: 20px;
    }
    @media (min-width: 768px) {
      .ai-steps-grid { grid-template-columns: repeat(3, 1fr); }
    }
    .ai-improve-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
      margin-top: 24px;
    }
    @media (min-width: 1024px) {
      .ai-improve-grid { grid-template-columns: repeat(3, 1fr); }
    }
    .ai-chat-shell {
      display: grid;
      grid-template-columns: 1fr;
      border: 1px solid rgba(16, 43, 70, 0.2);
      background: #fff;
      box-shadow: 0 8px 24px rgba(16, 43, 70, 0.08);
      min-height: 620px;
    }
    @media (min-width: 1024px) {
      .ai-chat-shell { grid-template-columns: 310px minmax(0, 1fr); }
    }
    .ai-chat-sidebar {
      background: var(--ued-cream);
      border-right: 1px solid rgba(16, 43, 70, 0.18);
      display: flex;
      flex-direction: column;
    }
  </style>
</head>
<body>

  <!-- 1. Thanh thông tin đầu trang (ngoài vùng Zoom để luôn ổn định và dễ thao tác) -->
  <div class="top-bar">
    <div class="container top-bar-inner">
      <p class="top-bar-uni">ĐẠI HỌC ĐÀ NẴNG – TRƯỜNG ĐẠI HỌC SƯ PHẠM</p>
      <div class="top-bar-right">
        <span class="top-bar-slogan">KẾT NỐI TRI THỨC – KIẾN TẠO TƯƠNG LAI</span>
        <div class="zoom-toolbar" role="group" aria-label="Công cụ điều chỉnh tỷ lệ hiển thị website">
          <button type="button" class="zoom-btn" id="zoomOutBtn" title="Thu nhỏ giao diện (−10%)" aria-label="Thu nhỏ giao diện (−10%)">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </button>
          <span class="zoom-value tabular-nums" id="zoomValueText" aria-live="polite" title="Tỷ lệ hiển thị hiện tại">100%</span>
          <button type="button" class="zoom-btn" id="zoomInBtn" title="Phóng to giao diện (+10%)" aria-label="Phóng to giao diện (+10%)">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </button>
          <button type="button" class="zoom-btn reset" id="zoomResetBtn" title="Khôi phục tỷ lệ mặc định 100%" aria-label="Khôi phục tỷ lệ mặc định 100%">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Toàn bộ nội dung website chịu tác động của công cụ Zoom -->
  <div id="zoomRoot">
    <!-- 2. Thanh điều hướng chính -->
    <header class="main-header">
      <div class="container header-inner">
        <a href="#trang-chu" class="brand" aria-label="UED AI — Trang chủ">
          <img class="brand-logo" src="${logoDataUri}" alt="Logo Trường Đại học Sư phạm – Đại học Đà Nẵng" />
          <span class="brand-name">UED AI</span>
        </a>

        <nav class="desktop-nav" aria-label="Điều hướng chính">
          <div class="nav-item-wrap">
            <a href="#trang-chu" class="nav-link active" data-nav="trang-chu">TRANG CHỦ</a>
          </div>
          <div class="nav-item-wrap">
            <a href="#gioi-thieu" class="nav-link" data-nav="gioi-thieu">GIỚI THIỆU</a>
          </div>
          <div class="nav-item-wrap">
            <a href="#chuong-trinh" class="nav-link" data-nav="chuong-trinh">CHƯƠNG TRÌNH ▾</a>
            <div class="nav-dropdown">
              <div class="nav-dropdown-panel">
                <div class="nav-dropdown-head">Cấu trúc phân hệ liên kết</div>
                <button type="button" class="nav-dropdown-btn" data-scroll="#chuong-trinh"><span>Chương trình Tin học (Lớp 3–5)</span></button>
                <button type="button" class="nav-dropdown-btn" data-scroll="#chuong-trinh"><span>Chương trình Công nghệ (Lớp 3–5)</span></button>
                <button type="button" class="nav-dropdown-btn" data-module="04"><span>04. Bản đồ chương trình</span><span class="nav-dropdown-status">Đang phát triển</span></button>
                <button type="button" class="nav-dropdown-btn" data-module="05"><span>05. Tra cứu yêu cầu cần đạt</span><span class="nav-dropdown-status">Đang phát triển</span></button>
                <button type="button" class="nav-dropdown-btn" data-module="06"><span>06. So sánh chương trình</span><span class="nav-dropdown-status">Đang phát triển</span></button>
              </div>
            </div>
          </div>
          <div class="nav-item-wrap">
            <a href="#he-sinh-thai" class="nav-link" data-nav="tro-ly-ai">TRỢ LÝ AI ▾</a>
            <div class="nav-dropdown">
              <div class="nav-dropdown-panel">
                <div class="nav-dropdown-head">Cấu trúc phân hệ liên kết</div>
                <button type="button" class="nav-dropdown-btn" data-open-assistant="1"><span>02. Trợ lý AI truy vấn tài liệu</span><span class="nav-dropdown-status" style="background:rgba(217,166,46,0.25);padding:2px 6px;color:#164B82;">Đã triển khai</span></button>
                <button type="button" class="nav-dropdown-btn" data-open-library="1"><span>03. Kho tài liệu số chính thức</span><span class="nav-dropdown-status" style="background:rgba(217,166,46,0.25);padding:2px 6px;color:#164B82;">Đã triển khai</span></button>
                <button type="button" class="nav-dropdown-btn" data-module="07"><span>07. Phân tích năng lực</span><span class="nav-dropdown-status">Đang phát triển</span></button>
              </div>
            </div>
          </div>
          <div class="nav-item-wrap">
            <a href="#quy-trinh" class="nav-link" data-nav="danh-gia-tro-ly-ai">ĐÁNH GIÁ TRỢ LÝ AI ▾</a>
            <div class="nav-dropdown">
              <div class="nav-dropdown-panel">
                <div class="nav-dropdown-head">Cấu trúc phân hệ liên kết</div>
                <button type="button" class="nav-dropdown-btn" data-scroll="#quy-trinh"><span>Quy trình nghiên cứu 6 bước</span></button>
                <button type="button" class="nav-dropdown-btn" data-module="08"><span>08. Bộ câu hỏi kiểm thử (20 câu)</span><span class="nav-dropdown-status">Đang phát triển</span></button>
                <button type="button" class="nav-dropdown-btn" data-module="09"><span>09. Đánh giá trợ lý AI (V1 &amp; V2)</span><span class="nav-dropdown-status">Đang phát triển</span></button>
              </div>
            </div>
          </div>
          <div class="nav-item-wrap">
            <a href="#nguoi-thuc-hien" class="nav-link" data-nav="ket-qua-nghien-cuu">KẾT QUẢ NGHIÊN CỨU ▾</a>
            <div class="nav-dropdown">
              <div class="nav-dropdown-panel">
                <div class="nav-dropdown-head">Cấu trúc phân hệ liên kết</div>
                <button type="button" class="nav-dropdown-btn" data-module="10"><span>10. Dashboard phân tích kết quả</span><span class="nav-dropdown-status">Đang phát triển</span></button>
                <button type="button" class="nav-dropdown-btn" data-module="11"><span>11. Nhật ký nghiên cứu AI</span><span class="nav-dropdown-status">Đang phát triển</span></button>
                <button type="button" class="nav-dropdown-btn" data-module="12"><span>12. Báo cáo nghiên cứu</span><span class="nav-dropdown-status">Đang phát triển</span></button>
              </div>
            </div>
          </div>
        </nav>

        <button type="button" class="hamburger-btn" id="hamburgerBtn" aria-label="Mở menu điều hướng" aria-expanded="false">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>

      <div class="mobile-drawer" id="mobileDrawer">
        <a href="#trang-chu" class="mobile-nav-link active">TRANG CHỦ</a>
        <a href="#gioi-thieu" class="mobile-nav-link">GIỚI THIỆU</a>
        <a href="#chuong-trinh" class="mobile-nav-link">CHƯƠNG TRÌNH</a>
        <a href="#he-sinh-thai" class="mobile-nav-link">TRỢ LÝ AI</a>
        <a href="#quy-trinh" class="mobile-nav-link">ĐÁNH GIÁ TRỢ LÝ AI</a>
        <a href="#nguoi-thuc-hien" class="mobile-nav-link">KẾT QUẢ NGHIÊN CỨU</a>
      </div>
    </header>

    <main id="homeView">
      <!-- 3. Banner chính – Hero Section (30% chữ trên / 70% ảnh trường dưới) -->
      <section id="trang-chu" class="hero">
        <div class="hero-top">
          <div class="hero-top-inner">
            <p class="hero-kicker">ĐỔI MỚI GIÁO DỤC CÙNG TRÍ TUỆ NHÂN TẠO</p>
            <h1 class="hero-title">
              <span class="hero-title-line">KHÁM PHÁ CHƯƠNG TRÌNH GIÁO DỤC</span>
              <span class="hero-title-line">TRONG KỶ NGUYÊN SỐ</span>
            </h1>
            <p class="hero-desc">
              Trợ lý truy vấn và phân tích Chương trình giáo dục phổ thông 2018 môn Tin học và Công nghệ cấp tiểu học.
            </p>
            <div class="hero-cta-wrap">
              <a href="#gioi-thieu" class="hero-cta">
                <span>KHÁM PHÁ HỆ THỐNG</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        <div class="hero-image-wrap">
          <img
            class="hero-image"
            src="${campusDataUri}"
            alt="Toàn cảnh Trường Đại học Sư phạm – Đại học Đà Nẵng nhìn từ cổng chính"
          />
        </div>
      </section>

      <!-- 4. Thanh truy cập nhanh 4 chức năng chính -->
      <section class="quick-bar" aria-label="Thanh truy cập nhanh các chức năng chính">
        <div class="quick-container">
          <div class="quick-grid">
            <button type="button" class="quick-item is-blue" data-open-assistant="1">
              <svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <path d="M12 8V4H8"></path>
                <rect width="16" height="12" x="4" y="8" rx="2"></rect>
                <path d="M2 14h2"></path>
                <path d="M20 14h2"></path>
                <path d="M15 13v2"></path>
                <path d="M9 13v2"></path>
              </svg>
              <h2 class="quick-title">TRỢ LÝ AI</h2>
              <p class="quick-desc">Hỏi đáp chương trình.</p>
              <span class="quick-rule" aria-hidden="true"></span>
              <span class="quick-arrow" aria-hidden="true">→</span>
            </button>

            <button type="button" class="quick-item is-gold" data-open-library="1">
              <svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <path d="m16 6 4 14"></path>
                <path d="M12 6v14"></path>
                <path d="M8 8v12"></path>
                <path d="M4 4v16"></path>
              </svg>
              <h2 class="quick-title">KHO TÀI LIỆU</h2>
              <p class="quick-desc">Khai thác nguồn chính thức.</p>
              <span class="quick-rule" aria-hidden="true"></span>
              <span class="quick-arrow" aria-hidden="true">→</span>
            </button>

            <button type="button" class="quick-item is-blue" data-module="05" data-scroll="#chuong-trinh">
              <svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <circle cx="11.5" cy="14.5" r="2.5"></circle>
                <path d="M13.3 16.3 15 18"></path>
              </svg>
              <h2 class="quick-title">TRA CỨU CHƯƠNG TRÌNH</h2>
              <p class="quick-desc">Khám phá yêu cầu cần đạt.</p>
              <span class="quick-rule" aria-hidden="true"></span>
              <span class="quick-arrow" aria-hidden="true">→</span>
            </button>

            <button type="button" class="quick-item is-gold" data-module="09" data-scroll="#he-sinh-thai">
              <svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <rect width="8" height="4" x="8" y="2" rx="1"></rect>
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                <path d="m9 14 2 2 4-4"></path>
              </svg>
              <h2 class="quick-title">ĐÁNH GIÁ TRỢ LÝ AI</h2>
              <p class="quick-desc">Kiểm thử và kiểm chứng.</p>
              <span class="quick-rule" aria-hidden="true"></span>
              <span class="quick-arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      <!-- 5. Giới thiệu dự án UED AI -->
      <section id="gioi-thieu" class="section-pad">
        <div class="container">
          <div class="intro-grid reveal">
            <div>
              <p class="section-kicker">GIỚI THIỆU DỰ ÁN UED AI</p>
              <h2 class="section-heading">KẾT NỐI TRI THỨC – KIẾN TẠO TƯƠNG LAI</h2>
              <div class="gold-rule"></div>
              <div class="intro-prose">
                <p>
                  <strong>UED AI</strong> là sản phẩm nghiên cứu ứng dụng trí tuệ nhân tạo nhằm hỗ trợ truy vấn, khai thác và phân tích Chương trình giáo dục phổ thông 2018 môn Tin học và Công nghệ cấp tiểu học.
                </p>
                <p>
                  Hệ thống hướng đến việc hỗ trợ sinh viên sư phạm, giáo viên và người nghiên cứu giáo dục tiếp cận tài liệu chính thức, đối chiếu yêu cầu cần đạt, phân tích cấu trúc chương trình và kiểm chứng chất lượng câu trả lời của trí tuệ nhân tạo.
                </p>
              </div>
              <div class="intro-meta-grid">
                <div>
                  <p class="meta-k">Cơ sở đào tạo</p>
                  <p class="meta-v">Trường Đại học Sư phạm – ĐHĐN</p>
                </div>
                <div>
                  <p class="meta-k">Phạm vi nghiên cứu</p>
                  <p class="meta-v">Tin học &amp; Công nghệ · Lớp 3, 4, 5</p>
                </div>
                <div>
                  <p class="meta-k">Văn bản căn cứ</p>
                  <p class="meta-v">CTGDPT 2018 (Cấp tiểu học)</p>
                </div>
              </div>
            </div>

            <div>
              <div class="placeholder-box">
                <div class="placeholder-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="3" y="3" width="18" height="18"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                </div>
                <p class="placeholder-title">KHUNG TƯ LIỆU ẢNH CHỜ BỔ SUNG</p>
                <p class="placeholder-desc">
                  Vị trí dành cho ảnh chụp thực tế sinh viên Trường Đại học Sư phạm – Đại học Đà Nẵng học tập và nghiên cứu học phần.
                </p>
              </div>
              <p class="fig-caption">Hình 01 — Tư liệu hoạt động nghiên cứu học phần (sẽ cập nhật khi có ảnh chính thức).</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Khám phá chương trình giáo dục -->
      <section id="chuong-trinh" class="section-pad bg-cream-band">
        <div class="container">
          <div class="section-head-split reveal">
            <div>
              <p class="section-kicker">CHƯƠNG TRÌNH GIÁO DỤC PHỔ THÔNG 2018</p>
              <h2 class="section-heading">KHÁM PHÁ CHƯƠNG TRÌNH</h2>
            </div>
            <p style="font-size:13.5px;color:rgba(16,43,70,0.75);max-width:440px;">
              Hai môn học trọng tâm được tổ chức tra cứu, đối chiếu yêu cầu cần đạt và phân tích phát triển năng lực theo lộ trình lớp 3, lớp 4 và lớp 5.
            </p>
          </div>

          <div class="curriculum-grid">
            <article class="program-panel primary reveal">
              <div>
                <div class="program-photo-slot">
                  <p style="font-size:10.5px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--ued-gold);">KHUNG CHỜ BỔ SUNG HÌNH ẢNH THỰC TẾ</p>
                  <p style="margin-top:4px;font-size:12px;color:rgba(255,255,255,0.75);max-width:300px;">Tư liệu tiết học Tin học cấp tiểu học — Sẽ cập nhật ảnh chụp thực tế.</p>
                </div>
                <div class="program-body">
                  <p style="font-size:10.5px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--ued-gold);">MÔN HỌC 01 · CẤP TIỂU HỌC</p>
                  <h3 class="program-title">CHƯƠNG TRÌNH TIN HỌC</h3>
                  <div style="margin-top:12px;width:48px;height:2.5px;background:var(--ued-gold);"></div>
                  <ul class="program-list">
                    <li><span class="program-bullet"></span><span>Phạm vi lớp 3, lớp 4 và lớp 5.</span></li>
                    <li><span class="program-bullet"></span><span>Tra cứu nội dung chương trình.</span></li>
                    <li><span class="program-bullet"></span><span>Tra cứu yêu cầu cần đạt.</span></li>
                    <li><span class="program-bullet"></span><span>Khám phá các thành phần năng lực tin học.</span></li>
                    <li><span class="program-bullet"></span><span>So sánh sự phát triển chương trình giữa các khối lớp.</span></li>
                  </ul>
                </div>
              </div>
              <div class="program-foot">
                <button type="button" class="btn-primary-gold" data-program="tin-hoc">KHÁM PHÁ CHƯƠNG TRÌNH TIN HỌC →</button>
              </div>
            </article>

            <article class="program-panel reveal">
              <div>
                <div class="program-photo-slot">
                  <p style="font-size:10.5px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--ued-blue);">KHUNG CHỜ BỔ SUNG HÌNH ẢNH THỰC TẾ</p>
                  <p style="margin-top:4px;font-size:12px;color:rgba(16,43,70,0.65);max-width:300px;">Tư liệu tiết học Công nghệ cấp tiểu học — Sẽ cập nhật ảnh chụp thực tế.</p>
                </div>
                <div class="program-body">
                  <p style="font-size:10.5px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--ued-blue);">MÔN HỌC 02 · CẤP TIỂU HỌC</p>
                  <h3 class="program-title">CHƯƠNG TRÌNH CÔNG NGHỆ</h3>
                  <div style="margin-top:12px;width:48px;height:2.5px;background:var(--ued-gold);"></div>
                  <ul class="program-list">
                    <li><span class="program-bullet"></span><span>Phạm vi lớp 3, lớp 4 và lớp 5.</span></li>
                    <li><span class="program-bullet"></span><span>Tra cứu nội dung chương trình.</span></li>
                    <li><span class="program-bullet"></span><span>Tra cứu yêu cầu cần đạt.</span></li>
                    <li><span class="program-bullet"></span><span>Khám phá các thành phần năng lực công nghệ.</span></li>
                    <li><span class="program-bullet"></span><span>So sánh sự phát triển chương trình giữa các khối lớp.</span></li>
                  </ul>
                </div>
              </div>
              <div class="program-foot">
                <button type="button" class="btn-primary-blue" data-program="cong-nghe">KHÁM PHÁ CHƯƠNG TRÌNH CÔNG NGHỆ →</button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 7. Quy trình nghiên cứu -->
      <section id="quy-trinh" class="section-pad" style="border-top:1px solid rgba(16,43,70,0.1);">
        <div class="container">
          <div class="reveal" style="max-width:740px;">
            <p class="section-kicker">PHƯƠNG PHÁP LUẬN &amp; ĐÁNH GIÁ TRỢ LÝ AI</p>
            <h2 class="section-heading">QUY TRÌNH NGHIÊN CỨU</h2>
            <div class="gold-rule"></div>
            <p style="margin-top:14px;font-size:14.5px;color:rgba(16,43,70,0.75);">
              Lộ trình nghiên cứu gồm 06 bước từ chuẩn hóa văn bản CTGDPT 2018 đến kiểm thử và đánh giá trợ lý AI qua hai phiên bản V1 và V2.
            </p>
          </div>

          <div class="process-grid">
            <div class="step-card reveal">
              <div>
                <div class="step-top"><span class="step-num tabular-nums">01</span><span class="step-line"></span><span class="step-node"></span></div>
                <p class="step-phase">Chuẩn bị nguồn dữ liệu</p>
                <h3 class="step-title">Thu thập và chuẩn hóa tài liệu chính thức.</h3>
              </div>
              <div class="step-foot"><span>Bước 01 / 06</span><span>Lộ trình dự kiến</span></div>
            </div>
            <div class="step-card reveal">
              <div>
                <div class="step-top"><span class="step-num tabular-nums">02</span><span class="step-line"></span><span class="step-node"></span></div>
                <p class="step-phase">Thiết kế hệ thống truy vấn</p>
                <h3 class="step-title">Xây dựng trợ lý AI truy vấn tài liệu.</h3>
              </div>
              <div class="step-foot"><span>Bước 02 / 06</span><span>Lộ trình dự kiến</span></div>
            </div>
            <div class="step-card reveal">
              <div>
                <div class="step-top"><span class="step-num tabular-nums">03</span><span class="step-line"></span><span class="step-node"></span></div>
                <p class="step-phase">Thiết lập tiêu chuẩn đánh giá</p>
                <h3 class="step-title">Xây dựng bộ 20 câu hỏi kiểm thử và đáp án chuẩn.</h3>
              </div>
              <div class="step-foot"><span>Bước 03 / 06</span><span>Lộ trình dự kiến</span></div>
            </div>
            <div class="step-card reveal">
              <div>
                <div class="step-top"><span class="step-num tabular-nums">04</span><span class="step-line"></span><span class="step-node"></span></div>
                <p class="step-phase">Đo lường phiên bản đầu tiên</p>
                <h3 class="step-title">Kiểm thử và đánh giá trợ lý AI phiên bản V1.</h3>
              </div>
              <div class="step-foot"><span>Bước 04 / 06</span><span>Lộ trình dự kiến</span></div>
            </div>
            <div class="step-card reveal">
              <div>
                <div class="step-top"><span class="step-num tabular-nums">05</span><span class="step-line"></span><span class="step-node"></span></div>
                <p class="step-phase">Tối ưu hóa mô hình truy xuất</p>
                <h3 class="step-title">Điều chỉnh prompt và cấu trúc nguồn tài liệu.</h3>
              </div>
              <div class="step-foot"><span>Bước 05 / 06</span><span>Lộ trình dự kiến</span></div>
            </div>
            <div class="step-card reveal">
              <div>
                <div class="step-top"><span class="step-num tabular-nums">06</span><span class="step-line"></span><span class="step-node"></span></div>
                <p class="step-phase">Đối chiếu &amp; tổng kết khoa học</p>
                <h3 class="step-title">Kiểm thử phiên bản V2, so sánh và phân tích kết quả.</h3>
              </div>
              <div class="step-foot"><span>Bước 06 / 06</span><span>Lộ trình dự kiến</span></div>
            </div>
          </div>
        </div>
      </section>

      <!-- 8. Hệ sinh thái UED AI (12 phân hệ) -->
      <section id="he-sinh-thai" class="section-pad bg-cream-band">
        <div class="container">
          <div class="section-head-split reveal">
            <div>
              <p class="section-kicker">KIẾN TRÚC MỞ RỘNG 12 PHÂN HỆ CHỨC NĂNG</p>
              <h2 class="section-heading">KHÁM PHÁ HỆ SINH THÁI UED AI</h2>
            </div>
            <p style="font-size:13.5px;color:rgba(16,43,70,0.75);max-width:520px;">
              12 phân hệ được quy hoạch theo 03 nhóm mục đích sử dụng. Trong giai đoạn hiện tại, phân hệ Trang chủ đã hoàn thiện; các phân hệ chuyên môn tiếp theo đang trong lộ trình phát triển.
            </p>
          </div>

          <!-- Nhóm I -->
          <div class="eco-group reveal">
            <div class="eco-group-head">
              <div>
                <span class="eco-group-badge">NHÓM I</span>
                <h3 class="eco-group-title">Cổng thông tin, Trợ lý AI &amp; Kho tài liệu</h3>
              </div>
              <p style="font-size:12px;color:rgba(16,43,70,0.7);">Tiếp nhận nhu cầu tra cứu, cung cấp giao diện hỏi đáp và lưu trữ văn bản gốc.</p>
            </div>
            <div class="eco-grid-1">
              <button type="button" class="eco-card active-card" data-module="01">
                <div>
                  <p style="font-size:11px;font-weight:700;letter-spacing:0.12em;color:var(--ued-gold);">PHÂN HỆ 01</p>
                  <h4 style="margin-top:10px;font-size:16.5px;font-weight:800;">01. Trang chủ</h4>
                  <p style="margin-top:8px;font-size:13.5px;color:rgba(255,255,255,0.88);">Điểm truy cập trung tâm giới thiệu đề tài, phạm vi nghiên cứu CTGDPT 2018 và kiến trúc tổng thể 12 phân hệ.</p>
                </div>
                <div style="margin-top:20px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.18);display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;letter-spacing:0.1em;color:var(--ued-gold);">
                  <span>TRANG HIỆN TẠI</span><span>↗</span>
                </div>
              </button>
              <button type="button" class="eco-card" data-open-assistant="1">
                <div>
                  <p style="font-size:11px;font-weight:700;letter-spacing:0.12em;color:var(--ued-blue);">PHÂN HỆ 02</p>
                  <h4 style="margin-top:10px;font-size:16.5px;font-weight:800;">02. Trợ lý AI</h4>
                  <p style="margin-top:8px;font-size:13.5px;color:rgba(16,43,70,0.75);">Không gian truy vấn và phân tích CTGDPT 2018 môn Tin học và Công nghệ tiểu học qua NotebookLM (V1, V2, V3) kèm ngân hàng câu hỏi mẫu.</p>
                </div>
                <div style="margin-top:20px;padding-top:12px;border-top:1px solid rgba(22,75,130,0.2);display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;letter-spacing:0.1em;color:var(--ued-blue);">
                  <span>ĐÃ TRIỂN KHAI</span><span>↗</span>
                </div>
              </button>
              <button type="button" class="eco-card" data-open-library="1">
                <div>
                  <p style="font-size:11px;font-weight:700;letter-spacing:0.12em;color:var(--ued-blue);">PHÂN HỆ 03</p>
                  <h4 style="margin-top:10px;font-size:16.5px;font-weight:800;">03. Kho tài liệu số</h4>
                  <p style="margin-top:8px;font-size:13.5px;color:rgba(16,43,70,0.75);">Lưu trữ có cấu trúc 03 văn bản CTGDPT 2018 bản gốc phục vụ đọc trực tuyến, tra cứu nhanh và trích xuất.</p>
                </div>
                <div style="margin-top:20px;padding-top:12px;border-top:1px solid rgba(22,75,130,0.2);display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;letter-spacing:0.1em;color:var(--ued-blue);">
                  <span>ĐÃ TRIỂN KHAI</span><span>↗</span>
                </div>
              </button>
            </div>
          </div>

          <!-- Nhóm II -->
          <div class="eco-group reveal">
            <div class="eco-group-head">
              <div>
                <span class="eco-group-badge">NHÓM II</span>
                <h3 class="eco-group-title">Phân tích &amp; Đối chiếu Chương trình 2018</h3>
              </div>
              <p style="font-size:12px;color:rgba(16,43,70,0.7);">Hệ thống hóa cấu trúc nội dung, yêu cầu cần đạt và phát triển năng lực lớp 3–5.</p>
            </div>
            <div class="eco-grid-2">
              <button type="button" class="eco-cell" data-module="04">
                <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;letter-spacing:0.1em;"><span style="color:var(--ued-blue);">PHÂN HỆ 04</span><span style="color:rgba(16,43,70,0.6);">ĐANG PHÁT TRIỂN</span></div>
                <h4 style="margin-top:6px;font-size:16.5px;font-weight:800;">04. Bản đồ chương trình</h4>
                <p style="margin-top:6px;font-size:13.5px;color:rgba(16,43,70,0.75);">Trực quan hóa cấu trúc tổng thể môn Tin học và Công nghệ xuyên suốt lớp 3, lớp 4 và lớp 5.</p>
              </button>
              <button type="button" class="eco-cell" data-module="05">
                <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;letter-spacing:0.1em;"><span style="color:var(--ued-blue);">PHÂN HỆ 05</span><span style="color:rgba(16,43,70,0.6);">ĐANG PHÁT TRIỂN</span></div>
                <h4 style="margin-top:6px;font-size:16.5px;font-weight:800;">05. Tra cứu yêu cầu cần đạt</h4>
                <p style="margin-top:6px;font-size:13.5px;color:rgba(16,43,70,0.75);">Tìm kiếm và lọc chi tiết các yêu cầu cần đạt theo môn học, khối lớp và chủ đề giảng dạy.</p>
              </button>
              <button type="button" class="eco-cell" data-module="06">
                <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;letter-spacing:0.1em;"><span style="color:var(--ued-blue);">PHÂN HỆ 06</span><span style="color:rgba(16,43,70,0.6);">ĐANG PHÁT TRIỂN</span></div>
                <h4 style="margin-top:6px;font-size:16.5px;font-weight:800;">06. So sánh chương trình</h4>
                <p style="margin-top:6px;font-size:13.5px;color:rgba(16,43,70,0.75);">Đối chiếu sự phát triển mức độ yêu cầu và nội dung kiến thức giữa các khối lớp 3, 4 và 5.</p>
              </button>
              <button type="button" class="eco-cell" data-module="07">
                <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;letter-spacing:0.1em;"><span style="color:var(--ued-blue);">PHÂN HỆ 07</span><span style="color:rgba(16,43,70,0.6);">ĐANG PHÁT TRIỂN</span></div>
                <h4 style="margin-top:6px;font-size:16.5px;font-weight:800;">07. Phân tích năng lực</h4>
                <p style="margin-top:6px;font-size:13.5px;color:rgba(16,43,70,0.75);">Hệ thống hóa các thành phần năng lực tin học và năng lực công nghệ đặc thù ở cấp tiểu học.</p>
              </button>
            </div>
          </div>

          <!-- Nhóm III -->
          <div class="eco-group reveal">
            <div class="eco-group-head">
              <div>
                <span class="eco-group-badge">NHÓM III</span>
                <h3 class="eco-group-title">Đánh giá trợ lý AI &amp; Báo cáo Nghiên cứu</h3>
              </div>
              <p style="font-size:12px;color:rgba(16,43,70,0.7);">Tổ chức bộ câu hỏi chuẩn, đánh giá chất lượng câu trả lời V1/V2 và tổng hợp kết quả.</p>
            </div>
            <div class="eco-list">
              <button type="button" class="eco-row" data-module="08">
                <div style="display:flex;align-items:center;gap:12px;"><span style="font-size:16px;font-weight:800;color:var(--ued-blue);" class="tabular-nums">08</span><strong style="font-size:15px;">Bộ câu hỏi kiểm thử</strong></div>
                <p style="font-size:13.5px;color:rgba(16,43,70,0.75);">Quản lý hệ thống 20 câu hỏi kiểm thử chuẩn hóa kèm đáp án đối chiếu từ văn bản chính thức.</p>
                <span style="font-size:10.5px;font-weight:700;letter-spacing:0.08em;color:rgba(16,43,70,0.65);text-align:right;">ĐANG PHÁT TRIỂN ↗</span>
              </button>
              <button type="button" class="eco-row" data-module="09">
                <div style="display:flex;align-items:center;gap:12px;"><span style="font-size:16px;font-weight:800;color:var(--ued-blue);" class="tabular-nums">09</span><strong style="font-size:15px;">Đánh giá trợ lý AI</strong></div>
                <p style="font-size:13.5px;color:rgba(16,43,70,0.75);">Kiểm thử câu trả lời của trợ lý AI, đối chiếu với đáp án chuẩn để đánh giá độ chính xác, độ đầy đủ, chất lượng dẫn nguồn và phát hiện nội dung suy diễn.</p>
                <span style="font-size:10.5px;font-weight:700;letter-spacing:0.08em;color:rgba(16,43,70,0.65);text-align:right;">ĐANG PHÁT TRIỂN ↗</span>
              </button>
              <button type="button" class="eco-row" data-module="10">
                <div style="display:flex;align-items:center;gap:12px;"><span style="font-size:16px;font-weight:800;color:var(--ued-blue);" class="tabular-nums">10</span><strong style="font-size:15px;">Dashboard phân tích kết quả</strong></div>
                <p style="font-size:13.5px;color:rgba(16,43,70,0.75);">Tổng hợp các số liệu định lượng khi hoàn thành thực nghiệm kiểm thử phiên bản V1 và V2.</p>
                <span style="font-size:10.5px;font-weight:700;letter-spacing:0.08em;color:rgba(16,43,70,0.65);text-align:right;">ĐANG PHÁT TRIỂN ↗</span>
              </button>
              <button type="button" class="eco-row" data-module="11">
                <div style="display:flex;align-items:center;gap:12px;"><span style="font-size:16px;font-weight:800;color:var(--ued-blue);" class="tabular-nums">11</span><strong style="font-size:15px;">Nhật ký nghiên cứu AI</strong></div>
                <p style="font-size:13.5px;color:rgba(16,43,70,0.75);">Ghi nhận quá trình điều chỉnh prompt, tinh chỉnh cấu trúc tài liệu và các thay đổi giữa từng đợt thử nghiệm.</p>
                <span style="font-size:10.5px;font-weight:700;letter-spacing:0.08em;color:rgba(16,43,70,0.65);text-align:right;">ĐANG PHÁT TRIỂN ↗</span>
              </button>
              <button type="button" class="eco-row" data-module="12">
                <div style="display:flex;align-items:center;gap:12px;"><span style="font-size:16px;font-weight:800;color:var(--ued-blue);" class="tabular-nums">12</span><strong style="font-size:15px;">Báo cáo nghiên cứu</strong></div>
                <p style="font-size:13.5px;color:rgba(16,43,70,0.75);">Tổng hợp kết quả nghiên cứu học phần, thảo luận khoa học và kiến nghị sư phạm.</p>
                <span style="font-size:10.5px;font-weight:700;letter-spacing:0.08em;color:rgba(16,43,70,0.65);text-align:right;">ĐANG PHÁT TRIỂN ↗</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- 9. Người thực hiện -->
      <section id="nguoi-thuc-hien" class="section-pad" style="border-top:1px solid rgba(16,43,70,0.1);">
        <div class="container">
          <div class="researcher-grid reveal">
            <div>
              <div class="placeholder-box" style="min-height:260px;">
                <div class="placeholder-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <p class="placeholder-title">ẢNH NGƯỜI THỰC HIỆN</p>
                <p class="placeholder-desc">Vị trí chờ bổ sung ảnh chân dung sinh viên thực hiện đề tài nghiên cứu.</p>
              </div>
            </div>

            <div>
              <p class="section-kicker">HỒ SƠ NGHIÊN CỨU HỌC PHẦN</p>
              <h2 class="section-heading">NGƯỜI THỰC HIỆN</h2>
              <div class="gold-rule"></div>
              <p style="margin-top:14px;font-size:13.5px;color:rgba(16,43,70,0.75);max-width:620px;">
                Thông tin tác giả, giảng viên hướng dẫn và đơn vị chuyên môn thuộc Trường Đại học Sư phạm – Đại học Đà Nẵng sẽ được cập nhật đầy đủ tại đây khi hoàn thiện hồ sơ báo cáo học phần.
              </p>
              <dl class="dossier-list">
                <div class="dossier-row"><dt class="dossier-dt">Họ và tên</dt><dd class="dossier-dd placeholder">Chờ bổ sung thông tin</dd></div>
                <div class="dossier-row"><dt class="dossier-dt">Mã sinh viên</dt><dd class="dossier-dd placeholder">Chờ bổ sung thông tin</dd></div>
                <div class="dossier-row"><dt class="dossier-dt">Lớp</dt><dd class="dossier-dd placeholder">Chờ bổ sung thông tin</dd></div>
                <div class="dossier-row"><dt class="dossier-dt">Khoa</dt><dd class="dossier-dd placeholder">Chờ bổ sung thông tin</dd></div>
                <div class="dossier-row"><dt class="dossier-dt">Giảng viên hướng dẫn</dt><dd class="dossier-dd placeholder">Chờ bổ sung thông tin</dd></div>
                <div class="dossier-row"><dt class="dossier-dt">Tên học phần</dt><dd class="dossier-dd">Phân tích và phát triển chương trình giáo dục</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Phân hệ 02: Trợ lý AI -->
    <main id="assistantView" class="ued-page-enter" style="display:none;background:var(--ued-cream);padding-bottom:36px;">
      <section class="lib-banner" style="padding:20px 0;">
        <div class="container">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;">
              <button type="button" id="aiBackToHomeBtn" style="padding:7px 14px;background:var(--ued-navy);color:#fff;border:1px solid rgba(217,166,46,0.7);font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;">← Trang chủ</button>
              <div>
                <p style="font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--ued-gold);">PHÂN HỆ 02 · TRỢ LÝ AI TRUY VẤN TÀI LIỆU CHÍNH THỨC (RAG V3)</p>
                <h1 style="font-size:20px;font-weight:800;text-transform:uppercase;letter-spacing:0.015em;line-height:1.2;">UED AI – TRỢ LÝ TRUY VẤN VÀ PHÂN TÍCH CHƯƠNG TRÌNH</h1>
              </div>
            </div>
            <button type="button" data-open-library="1" style="padding:8px 14px;background:var(--ued-gold);color:var(--ued-navy);font-size:11px;font-weight:800;text-transform:uppercase;">Kho tài liệu số</button>
          </div>
        </div>
      </section>

      <div class="container" style="padding-top:24px;">
        <div class="ai-chat-shell">
          <aside class="ai-chat-sidebar">
            <div style="padding:14px;background:#fff;border-bottom:1px solid rgba(16,43,70,0.15);">
              <button type="button" id="aiNewChatBtn" style="width:100%;padding:10px 14px;background:var(--ued-blue);color:#fff;border:2px solid var(--ued-navy);font-size:12px;font-weight:800;text-transform:uppercase;">+ Cuộc trò chuyện mới</button>
            </div>
            <div style="padding:14px;border-bottom:1px solid rgba(16,43,70,0.15);background:rgba(255,255,255,0.75);">
              <p style="font-size:11px;font-weight:800;text-transform:uppercase;color:var(--ued-blue);margin-bottom:8px;">Bộ lọc môn học</p>
              <div id="aiSubjectFilters" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;"></div>
              <p style="font-size:11px;font-weight:800;text-transform:uppercase;color:var(--ued-blue);margin:12px 0 8px;">Bộ lọc khối lớp</p>
              <div id="aiGradeFilters" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;"></div>
            </div>
            <div style="padding:14px;border-bottom:1px solid rgba(16,43,70,0.15);flex:1;">
              <p style="font-size:11px;font-weight:800;text-transform:uppercase;color:var(--ued-blue);margin-bottom:8px;">Lịch sử trò chuyện</p>
              <p style="font-size:12px;color:rgba(16,43,70,0.72);">Hội thoại và ngữ cảnh RAG được lưu trên phiên bản ứng dụng máy chủ UED AI.</p>
            </div>
            <div style="padding:14px;background:#fff;">
              <p style="font-size:11px;font-weight:800;text-transform:uppercase;color:var(--ued-blue);margin-bottom:8px;">Tài liệu nguồn (CTGDPT 2018)</p>
              <div style="font-size:12px;line-height:1.5;display:flex;flex-direction:column;gap:6px;">
                <div style="padding:8px;background:var(--ued-cream);border:1px solid rgba(16,43,70,0.15);"><strong>TL01</strong> · Chương trình tổng thể (53 tr.)</div>
                <div style="padding:8px;background:var(--ued-cream);border:1px solid rgba(16,43,70,0.15);"><strong>TL02</strong> · Môn Tin học (85 tr.)</div>
                <div style="padding:8px;background:var(--ued-cream);border:1px solid rgba(16,43,70,0.15);"><strong>TL03</strong> · Môn Công nghệ (58 tr.)</div>
              </div>
            </div>
          </aside>

          <div style="display:flex;flex-direction:column;background:#fff;min-width:0;">
            <div style="padding:12px 20px;background:var(--ued-cream);border-bottom:1px solid rgba(16,43,70,0.15);">
              <p style="font-size:13.5px;font-weight:800;color:var(--ued-navy);">Không gian hỏi đáp UED AI (RAG V3 · 12 phân vùng)</p>
              <p id="aiScopeSummary" style="font-size:11.5px;color:rgba(16,43,70,0.75);"></p>
            </div>

            <div style="padding:20px;flex:1;overflow-y:auto;">
              <div style="background:var(--ued-cream);border:1px solid rgba(16,43,70,0.2);padding:18px;">
                <h2 style="font-size:18px;font-weight:800;color:var(--ued-navy);">Xin chào! Tôi là Trợ lý nghiên cứu UED AI</h2>
                <p style="margin-top:8px;font-size:13.5px;color:rgba(16,43,70,0.85);line-height:1.6;">Trợ lý sử dụng Gemini API kết hợp hệ thống truy xuất RAG V3 trên 03 tệp PDF chính thức (12 phân vùng và bảng chỉ mục nguồn). Khi mở bản tệp tĩnh UED_AI.html ngoại tuyến không có máy chủ backend, khung chat không tạo câu trả lời giả; vui lòng chạy ứng dụng web UED AI có kết nối máy chủ runtime để truy vấn trực tiếp.</p>
              </div>
              <div id="aiPromptFilterRow" style="margin-top:18px;display:flex;flex-wrap:wrap;gap:6px;"></div>
              <div id="aiPromptGroupsContainer" class="ai-prompt-grid"></div>
            </div>

            <div style="padding:14px 20px;background:var(--ued-cream);border-top:1px solid rgba(16,43,70,0.18);">
              <div style="display:flex;gap:10px;background:#fff;border:2px solid rgba(16,43,70,0.28);padding:10px;">
                <input id="aiOfflinePromptInput" type="text" readonly value="" placeholder="Khung nhập câu hỏi trực tiếp khả dụng khi chạy trên máy chủ UED AI (server.ts + Gemini API)." style="flex:1;border:none;outline:none;font-size:13px;color:var(--ued-navy);background:transparent;" />
                <button type="button" disabled style="padding:9px 16px;background:rgba(16,43,70,0.25);color:#fff;font-size:12px;font-weight:800;text-transform:uppercase;cursor:not-allowed;">Gửi câu hỏi</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Phân hệ 03: Kho tài liệu số -->
    <main id="libraryView" class="ued-page-enter" style="display:none;background:var(--ued-cream);padding-bottom:48px;">
      <section class="lib-banner">
        <div class="container">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding-bottom:18px;border-bottom:1px solid rgba(255,255,255,0.15);">
            <button type="button" id="backToHomeBtn" style="padding:7px 14px;background:var(--ued-navy);color:#fff;border:1px solid rgba(217,166,46,0.7);font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;">← Quay lại Trang chủ</button>
            <span style="font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--ued-gold);">PHÂN HỆ 03 · THƯ VIỆN VĂN BẢN CHÍNH THỨC</span>
          </div>
          <h1 style="margin-top:24px;font-size:34px;font-weight:800;text-transform:uppercase;letter-spacing:0.02em;">KHO TÀI LIỆU SỐ</h1>
          <div style="margin-top:12px;width:80px;height:3px;background:var(--ued-gold);"></div>
          <p style="margin-top:16px;font-size:15.5px;color:rgba(255,255,255,0.92);max-width:760px;">Nguồn tri thức chính thức phục vụ truy vấn, phân tích và nghiên cứu chương trình giáo dục phổ thông.</p>
        </div>
      </section>

      <div class="container">
        <div class="lib-stats-grid">
          <div class="lib-stat-card"><div class="lib-stat-icon tabular-nums">03</div><div><p style="font-size:14px;font-weight:800;text-transform:uppercase;">Tài liệu chính thức</p><p style="font-size:12px;color:rgba(16,43,70,0.75);">Thông tư số 32/2018/TT-BGDĐT</p></div></div>
          <div class="lib-stat-card"><div class="lib-stat-icon tabular-nums">196</div><div><p style="font-size:14px;font-weight:800;text-transform:uppercase;">Trang tài liệu</p><p style="font-size:12px;color:rgba(16,43,70,0.75);">53 + 85 + 58 trang bản gốc</p></div></div>
          <div class="lib-stat-card"><div class="lib-stat-icon tabular-nums">03</div><div><p style="font-size:14px;font-weight:800;text-transform:uppercase;">Khối lớp nghiên cứu</p><p style="font-size:12px;color:rgba(16,43,70,0.75);">Lớp 3, Lớp 4 và Lớp 5 tiểu học</p></div></div>
        </div>

        <div class="lib-search-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <label for="libSearchInput" style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.1em;color:var(--ued-blue);">Tìm kiếm tài liệu chính thức</label>
            <span id="libSearchCount" style="font-size:12px;font-weight:700;color:rgba(16,43,70,0.75);">Hiển thị 3 / 03 tài liệu</span>
          </div>
          <input id="libSearchInput" type="search" class="lib-search-input" placeholder="Nhập từ khóa tìm kiếm (TL01, Tin học, Công nghệ, Lớp 4, đánh giá)..." />
        </div>

        <div id="libDocsContainer" style="margin-top:28px;"></div>

        <div style="margin-top:32px;background:var(--ued-navy);color:#fff;border-left:4px solid var(--ued-gold);padding:20px 24px;">
          <p style="font-size:11px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:var(--ued-gold);">GHI CHÚ HỌC THUẬT &amp; PHẠM VI DỮ LIỆU</p>
          <p style="margin-top:8px;font-size:14px;color:rgba(255,255,255,0.92);">Kho tài liệu sử dụng các văn bản chương trình giáo dục phổ thông bản gốc ban hành năm 2018. Phạm vi nghiên cứu tập trung vào môn Tin học và Công nghệ cấp tiểu học. Các văn bản sửa đổi, bổ sung chưa được tích hợp trong phiên bản nghiên cứu này.</p>
          <p style="margin-top:10px;font-size:12px;color:rgba(255,255,255,0.72);">Lưu ý bản HTML độc lập (UED_AI.html): 03 file PDF gốc được nhúng trực tiếp để xem và tải ngoại tuyến bằng trình xem PDF mặc định của trình duyệt. Phiên bản chạy trên máy chủ web hỗ trợ đầy đủ tính năng trích xuất ảnh bìa trang 1 và trình đọc PDF.js tùy biến.</p>
        </div>
      </div>
    </main>

    <!-- 10. Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div style="display:flex;align-items:center;gap:12px;">
              <img src="${logoDataUri}" alt="Logo Trường Đại học Sư phạm – Đại học Đà Nẵng" style="width:40px;height:40px;object-fit:contain;background:rgba(255,255,255,0.05);padding:2px;" />
              <div>
                <p style="font-size:18px;font-weight:800;letter-spacing:-0.01em;text-transform:uppercase;">UED AI</p>
                <p style="font-size:10.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--ued-gold);">KẾT NỐI TRI THỨC – KIẾN TẠO TƯƠNG LAI</p>
              </div>
            </div>
            <p style="margin-top:14px;font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:rgba(255,255,255,0.55);">Đề tài nghiên cứu học phần</p>
            <p style="margin-top:4px;font-size:13.5px;color:rgba(255,255,255,0.9);max-width:420px;">
              Trợ lý truy vấn và phân tích Chương trình giáo dục phổ thông 2018 môn Tin học và Công nghệ cấp tiểu học.
            </p>
          </div>

          <div>
            <h3 style="font-size:11.5px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--ued-gold);">ĐIỀU HƯỚNG NHANH</h3>
            <ul class="footer-links">
              <li><a href="#trang-chu">TRANG CHỦ</a></li>
              <li><a href="#gioi-thieu">GIỚI THIỆU</a></li>
              <li><a href="#chuong-trinh">CHƯƠNG TRÌNH</a></li>
              <li><a href="#he-sinh-thai">TRỢ LÝ AI</a></li>
              <li><a href="#quy-trinh">ĐÁNH GIÁ TRỢ LÝ AI</a></li>
              <li><a href="#nguoi-thuc-hien">NGƯỜI THỰC HIỆN</a></li>
            </ul>
          </div>

          <div>
            <h3 style="font-size:11.5px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--ued-gold);">THÔNG TIN LIÊN HỆ</h3>
            <dl style="margin-top:14px;display:flex;flex-direction:column;gap:10px;font-size:13.5px;">
              <div><dt style="font-size:10.5px;text-transform:uppercase;letter-spacing:0.1em;color:rgba(255,255,255,0.55);">Đơn vị đào tạo</dt><dd>Trường Đại học Sư phạm – Đại học Đà Nẵng</dd></div>
              <div><dt style="font-size:10.5px;text-transform:uppercase;letter-spacing:0.1em;color:rgba(255,255,255,0.55);">Học phần</dt><dd>Phân tích và phát triển chương trình giáo dục</dd></div>
              <div><dt style="font-size:10.5px;text-transform:uppercase;letter-spacing:0.1em;color:rgba(255,255,255,0.55);">Email / Liên hệ nhóm thực hiện</dt><dd style="font-style:italic;color:rgba(255,255,255,0.6);">Chờ bổ sung thông tin liên hệ</dd></div>
            </dl>
          </div>
        </div>

        <div class="footer-bottom">
          <p style="font-weight:500;">UED AI là sản phẩm nghiên cứu học phần của sinh viên Trường Đại học Sư phạm – Đại học Đà Nẵng, không phải website chính thức của Nhà trường.</p>
          <p style="color:rgba(255,255,255,0.6);">Giai đoạn 1 · Trang chủ &amp; Kiến trúc hệ thống 12 phân hệ</p>
        </div>
      </div>
    </footer>
  </div>

  <!-- Nút quay về đầu trang -->
  <button type="button" class="back-to-top" id="backToTop" aria-label="Quay về đầu trang">↑</button>

  <!-- Modal thông tin phân hệ -->
  <div class="modal-backdrop" id="infoModal" role="dialog" aria-modal="true" aria-labelledby="modalHeading">
    <div class="modal-box">
      <div class="modal-head">
        <span id="modalKicker" style="font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--ued-gold);"></span>
        <button type="button" id="modalCloseBtn" style="color:#fff;font-size:20px;line-height:1;padding:4px 8px;" aria-label="Đóng">×</button>
      </div>
      <div class="modal-body">
        <h3 id="modalHeading" style="font-size:20px;font-weight:800;color:var(--ued-navy);"></h3>
        <p id="modalStatus" style="margin-top:6px;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;"></p>
        <p id="modalDesc" style="margin-top:14px;padding-top:14px;border-top:1px solid rgba(16,43,70,0.12);font-size:14.5px;color:rgba(16,43,70,0.85);"></p>
        <div id="modalDetailsWrap" style="display:none;margin-top:14px;background:var(--ued-cream);border:1px solid rgba(16,43,70,0.12);padding:14px;">
          <p style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--ued-blue);">Nội dung đánh giá trọng tâm</p>
          <ul id="modalDetailsList" style="margin-top:8px;list-style:none;display:flex;flex-direction:column;gap:6px;font-size:13.5px;color:rgba(16,43,70,0.85);"></ul>
        </div>
        <p id="modalNote" style="margin-top:12px;font-size:13px;color:rgba(16,43,70,0.7);"></p>
        <div style="margin-top:20px;display:flex;justify-content:flex-end;">
          <button type="button" id="modalDoneBtn" class="btn-primary-blue">Đóng</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Trình đọc PDF cho bản độc lập -->
  <div class="modal-backdrop" id="pdfModal" role="dialog" aria-modal="true" aria-label="Trình đọc tài liệu PDF">
    <div class="pdf-modal-box">
      <div style="background:var(--ued-navy);color:#fff;padding:10px 18px;border-bottom:2px solid var(--ued-gold);display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;">
          <span id="pdfModalCode" style="padding:2px 8px;background:var(--ued-gold);color:var(--ued-navy);font-size:11px;font-weight:800;"></span>
          <strong id="pdfModalTitle" style="font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></strong>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
          <a id="pdfModalDownload" href="#" download="" style="padding:6px 12px;background:var(--ued-blue);color:#fff;font-size:11px;font-weight:700;text-transform:uppercase;">Tải PDF</a>
          <button type="button" id="pdfModalClose" style="padding:4px 10px;background:var(--ued-red);color:#fff;font-size:14px;font-weight:700;" aria-label="Đóng trình đọc PDF">✕</button>
        </div>
      </div>
      <div style="flex:1;display:flex;min-height:0;">
        <div id="pdfModalAnchors" style="width:260px;background:#fff;border-right:1px solid rgba(16,43,70,0.2);padding:12px;overflow-y:auto;"></div>
        <iframe id="pdfModalFrame" title="Trình xem PDF" style="flex:1;border:0;width:100%;height:100%;background:#1D2D3E;"></iframe>
      </div>
    </div>
  </div>

  <script>
    (function () {
      var ZOOM_KEY = 'ued_ai_zoom_level';
      var MIN_ZOOM = 70;
      var MAX_ZOOM = 150;
      var STEP = 10;
      var zoomRoot = document.getElementById('zoomRoot');
      var zoomOutBtn = document.getElementById('zoomOutBtn');
      var zoomInBtn = document.getElementById('zoomInBtn');
      var zoomResetBtn = document.getElementById('zoomResetBtn');
      var zoomValueText = document.getElementById('zoomValueText');
      var supportsZoom = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('zoom', '1.1');

      function readZoom() {
        try {
          var v = parseInt(localStorage.getItem(ZOOM_KEY), 10);
          if (!isNaN(v) && v >= MIN_ZOOM && v <= MAX_ZOOM && v % STEP === 0) return v;
        } catch (e) {}
        return 100;
      }

      var currentZoom = readZoom();

      function applyZoom(val) {
        currentZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, val));
        zoomValueText.textContent = currentZoom + '%';
        zoomOutBtn.disabled = currentZoom <= MIN_ZOOM;
        zoomInBtn.disabled = currentZoom >= MAX_ZOOM;
        zoomResetBtn.disabled = currentZoom === 100;

        var scale = currentZoom / 100;
        if (currentZoom === 100) {
          zoomRoot.style.zoom = '';
          zoomRoot.style.transform = '';
          zoomRoot.style.transformOrigin = '';
          zoomRoot.style.width = '';
        } else if (supportsZoom) {
          zoomRoot.style.zoom = String(scale);
          zoomRoot.style.transform = '';
          zoomRoot.style.width = '';
        } else {
          zoomRoot.style.transform = 'scale(' + scale + ')';
          zoomRoot.style.transformOrigin = 'top left';
          zoomRoot.style.width = (100 / scale) + '%';
        }
        try { localStorage.setItem(ZOOM_KEY, String(currentZoom)); } catch (e) {}
      }

      applyZoom(currentZoom);

      zoomOutBtn.addEventListener('click', function () { applyZoom(currentZoom - STEP); });
      zoomInBtn.addEventListener('click', function () { applyZoom(currentZoom + STEP); });
      zoomResetBtn.addEventListener('click', function () { applyZoom(100); });

      var hamburgerBtn = document.getElementById('hamburgerBtn');
      var mobileDrawer = document.getElementById('mobileDrawer');
      var backToTop = document.getElementById('backToTop');
      var infoModal = document.getElementById('infoModal');
      var modalKicker = document.getElementById('modalKicker');
      var modalHeading = document.getElementById('modalHeading');
      var modalStatus = document.getElementById('modalStatus');
      var modalDesc = document.getElementById('modalDesc');
      var modalDetailsWrap = document.getElementById('modalDetailsWrap');
      var modalDetailsList = document.getElementById('modalDetailsList');
      var modalNote = document.getElementById('modalNote');

      var MODULES = {
        '01': { title: '01. Trang chủ', status: 'TRANG HIỆN TẠI', desc: 'Điểm truy cập trung tâm giới thiệu đề tài, phạm vi nghiên cứu CTGDPT 2018 và kiến trúc tổng thể 12 phân hệ.', note: 'Đã hoàn thiện trong giai đoạn 1 với cấu trúc điều hướng mở rộng cho toàn hệ thống.' },
        '02': { title: '02. Trợ lý AI', status: 'ĐANG PHÁT TRIỂN', desc: 'Công cụ hỏi đáp và hỗ trợ truy vấn nội dung dựa trên tài liệu chương trình Tin học và Công nghệ tiểu học.', note: 'Phát triển ở giai đoạn tiếp theo sau khi chuẩn hóa xong kho tài liệu chính thức.' },
        '03': { title: '03. Kho tài liệu số', status: 'ĐANG PHÁT TRIỂN', desc: 'Lưu trữ có cấu trúc các văn bản Chương trình giáo dục phổ thông 2018 phục vụ đối chiếu và trích xuất.', note: 'Quản lý 03 tài liệu chương trình gốc và phân tách theo khối lớp, mạch nội dung.' },
        '04': { title: '04. Bản đồ chương trình', status: 'ĐANG PHÁT TRIỂN', desc: 'Trực quan hóa cấu trúc tổng thể môn Tin học và Công nghệ xuyên suốt lớp 3, lớp 4 và lớp 5.', note: 'Hiển thị mối liên kết giữa các chủ đề và mạch kiến thức theo từng năm học.' },
        '05': { title: '05. Tra cứu yêu cầu cần đạt', status: 'ĐANG PHÁT TRIỂN', desc: 'Tìm kiếm và lọc chi tiết các yêu cầu cần đạt theo môn học, khối lớp và chủ đề giảng dạy.', note: 'Hỗ trợ sinh viên sư phạm và giáo viên đối chiếu nhanh mục tiêu bài học.' },
        '06': { title: '06. So sánh chương trình', status: 'ĐANG PHÁT TRIỂN', desc: 'Đối chiếu sự phát triển mức độ yêu cầu và nội dung kiến thức giữa các khối lớp 3, 4 và 5.', note: 'Phân tích tính kế thừa, đồng tâm và phát triển theo chiều dọc của chương trình.' },
        '07': { title: '07. Phân tích năng lực', status: 'ĐANG PHÁT TRIỂN', desc: 'Hệ thống hóa các thành phần năng lực tin học và năng lực công nghệ đặc thù ở cấp tiểu học.', note: 'Liên kết biểu hiện năng lực cụ thể với từng mạch nội dung chương trình.' },
        '08': { title: '08. Bộ câu hỏi kiểm thử', status: 'ĐANG PHÁT TRIỂN', desc: 'Quản lý hệ thống 20 câu hỏi kiểm thử chuẩn hóa kèm đáp án đối chiếu từ văn bản chính thức.', note: 'Làm bộ thước đo chuẩn phục vụ đánh giá độ chính xác của trợ lý AI.' },
        '09': {
          title: '09. Đánh giá trợ lý AI',
          status: 'ĐANG PHÁT TRIỂN',
          desc: 'Kiểm thử câu trả lời của trợ lý AI, đối chiếu với đáp án chuẩn để đánh giá độ chính xác, độ đầy đủ, chất lượng dẫn nguồn và phát hiện nội dung suy diễn.',
          details: [
            'Kiểm thử câu trả lời của trợ lý AI.',
            'Đối chiếu câu trả lời AI với đáp án chuẩn.',
            'Đánh giá độ chính xác.',
            'Đánh giá độ đầy đủ.',
            'Đánh giá chất lượng dẫn nguồn.',
            'Phát hiện lỗi suy diễn hoặc nội dung không có căn cứ.',
            'So sánh chất lượng trợ lý AI trước và sau khi cải tiến.'
          ],
          note: 'Triển khai đánh giá đối chứng chất lượng câu trả lời giữa phiên bản V1 và V2.'
        },
        '10': { title: '10. Dashboard phân tích kết quả', status: 'ĐANG PHÁT TRIỂN', desc: 'Tổng hợp các số liệu định lượng khi hoàn thành thực nghiệm kiểm thử phiên bản V1 và V2.', note: 'Chỉ hiển thị số liệu thực nghiệm sau khi quá trình kiểm thử được triển khai.' },
        '11': { title: '11. Nhật ký nghiên cứu AI', status: 'ĐANG PHÁT TRIỂN', desc: 'Ghi nhận quá trình điều chỉnh prompt, tinh chỉnh cấu trúc tài liệu và các thay đổi giữa từng đợt thử nghiệm.', note: 'Đảm bảo tính minh bạch và khả năng tái lập trong nghiên cứu học phần.' },
        '12': { title: '12. Báo cáo nghiên cứu', status: 'ĐANG PHÁT TRIỂN', desc: 'Tổng hợp kết quả nghiên cứu học phần, thảo luận khoa học và kiến nghị sư phạm.', note: 'Xuất bản nội dung tổng kết sau khi hoàn tất toàn bộ 6 bước quy trình.' }
      };

      if (hamburgerBtn && mobileDrawer) {
        hamburgerBtn.addEventListener('click', function () {
          var isOpen = mobileDrawer.classList.toggle('open');
          hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
        mobileDrawer.querySelectorAll('a').forEach(function (link) {
          link.addEventListener('click', function () {
            mobileDrawer.classList.remove('open');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
          });
        });
      }

      document.querySelectorAll('[data-scroll]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = document.querySelector(btn.getAttribute('data-scroll'));
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      function openModal(kicker, heading, statusText, isActive, desc, note, details) {
        modalKicker.textContent = kicker;
        modalHeading.textContent = heading;
        modalStatus.textContent = statusText;
        modalStatus.style.color = isActive ? '#164B82' : '#D71920';
        modalDesc.textContent = desc;
        modalNote.textContent = note;
        modalDetailsList.innerHTML = '';
        if (details && details.length) {
          details.forEach(function (d) {
            var li = document.createElement('li');
            li.style.display = 'flex';
            li.style.gap = '8px';
            li.innerHTML = '<span style="margin-top:7px;width:6px;height:6px;background:#D9A62E;flex-shrink:0;"></span><span>' + d + '</span>';
            modalDetailsList.appendChild(li);
          });
          modalDetailsWrap.style.display = 'block';
        } else {
          modalDetailsWrap.style.display = 'none';
        }
        infoModal.classList.add('open');
      }

      function closeModal() {
        infoModal.classList.remove('open');
      }

      document.querySelectorAll('[data-module]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-module');
          var mod = MODULES[id];
          if (!mod) return;
          openModal('KIẾN TRÚC PHÂN HỆ ' + id, mod.title, mod.status, id === '01', mod.desc, mod.note, mod.details);
        });
      });

      document.querySelectorAll('[data-program]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var prog = btn.getAttribute('data-program');
          if (prog === 'tin-hoc') {
            openModal('MÔN HỌC 01 · CẤP TIỂU HỌC', 'CHƯƠNG TRÌNH TIN HỌC', 'TRẠNG THÁI: ĐANG PHÁT TRIỂN', false, 'Phạm vi lớp 3, lớp 4 và lớp 5. Tra cứu nội dung chương trình, yêu cầu cần đạt, thành phần năng lực tin học và so sánh giữa các khối lớp.', 'Các phân hệ tra cứu chi tiết (04, 05, 06, 07) sẽ được tích hợp ở giai đoạn tiếp theo.');
          } else {
            openModal('MÔN HỌC 02 · CẤP TIỂU HỌC', 'CHƯƠNG TRÌNH CÔNG NGHỆ', 'TRẠNG THÁI: ĐANG PHÁT TRIỂN', false, 'Phạm vi lớp 3, lớp 4 và lớp 5. Tra cứu nội dung chương trình, yêu cầu cần đạt, thành phần năng lực công nghệ và so sánh giữa các khối lớp.', 'Các phân hệ tra cứu chi tiết (04, 05, 06, 07) sẽ được tích hợp ở giai đoạn tiếp theo.');
          }
        });
      });

      document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
      document.getElementById('modalDoneBtn').addEventListener('click', closeModal);
      infoModal.addEventListener('click', function (e) {
        if (e.target === infoModal) closeModal();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeModal();
      });

      var sectionMap = {
        'trang-chu': 'trang-chu',
        'gioi-thieu': 'gioi-thieu',
        'chuong-trinh': 'chuong-trinh',
        'quy-trinh': 'danh-gia-tro-ly-ai',
        'he-sinh-thai': 'tro-ly-ai',
        'nguoi-thuc-hien': 'ket-qua-nghien-cuu'
      };
      var navLinks = document.querySelectorAll('.nav-link[data-nav]');
      window.addEventListener('scroll', function () {
        if (window.scrollY > 480) {
          backToTop.classList.add('visible');
        } else {
          backToTop.classList.remove('visible');
        }
        var scrollY = window.scrollY + 120;
        var active = 'trang-chu';
        Object.keys(sectionMap).forEach(function (id) {
          var el = document.getElementById(id);
          if (el && el.offsetTop <= scrollY) active = sectionMap[id];
        });
        navLinks.forEach(function (a) {
          if (a.getAttribute('data-nav') === active) a.classList.add('active');
          else a.classList.remove('active');
        });
      }, { passive: true });

      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var reveals = document.querySelectorAll('.reveal');
      if (reducedMotion || !('IntersectionObserver' in window)) {
        reveals.forEach(function (el) { el.classList.add('visible'); });
      } else {
        var obs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.1 });
        reveals.forEach(function (el) { obs.observe(el); });
      }

      /* Digital Library Logic in Standalone HTML */
      var homeView = document.getElementById('homeView');
      var libraryView = document.getElementById('libraryView');
      var libDocsContainer = document.getElementById('libDocsContainer');
      var libSearchInput = document.getElementById('libSearchInput');
      var libSearchCount = document.getElementById('libSearchCount');
      var pdfModal = document.getElementById('pdfModal');
      var pdfModalCode = document.getElementById('pdfModalCode');
      var pdfModalTitle = document.getElementById('pdfModalTitle');
      var pdfModalDownload = document.getElementById('pdfModalDownload');
      var pdfModalAnchors = document.getElementById('pdfModalAnchors');
      var pdfModalFrame = document.getElementById('pdfModalFrame');

      function b64ToBlobUrl(b64) {
        var bin = atob(b64);
        var len = bin.length;
        var bytes = new Uint8Array(len);
        for (var i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
        return URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
      }

      var LIB_DOCS = [
        {
          code: 'TL01',
          title: 'TL01 – Chương trình giáo dục phổ thông – Chương trình tổng thể',
          shortTitle: 'Chương trình giáo dục phổ thông – Chương trình tổng thể',
          authority: 'Bộ Giáo dục và Đào tạo',
          legal: 'Thông tư số 32/2018/TT-BGDĐT',
          date: '26/12/2018',
          version: 'Bản gốc năm 2018',
          pages: 53,
          scope: 'Cấp tiểu học',
          desc: 'Cung cấp khung chương trình, mục tiêu giáo dục, yêu cầu cần đạt về phẩm chất và năng lực, kế hoạch giáo dục, định hướng nội dung, phương pháp và đánh giá.',
          fileName: 'TL01-Chuong-trinh-GDPT-2018-Tong-the.pdf',
          citation: 'Bộ Giáo dục và Đào tạo (2018). Chương trình giáo dục phổ thông – Chương trình tổng thể (Ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26 tháng 12 năm 2018 của Bộ trưởng Bộ Giáo dục và Đào tạo). Hà Nội.',
          blobUrl: b64ToBlobUrl('${tl01Base64}'),
          anchors: [
            { label: 'Mục tiêu cấp tiểu học', range: 'Trang 6', page: 6 },
            { label: 'Phẩm chất và năng lực', range: 'Trang 7', page: 7 },
            { label: 'Kế hoạch giáo dục cấp tiểu học', range: 'Trang 8–9', page: 8 },
            { label: 'Phương pháp và đánh giá giáo dục', range: 'Trang 32', page: 32 }
          ]
        },
        {
          code: 'TL02',
          title: 'TL02 – Chương trình giáo dục phổ thông môn Tin học',
          shortTitle: 'Chương trình giáo dục phổ thông môn Tin học',
          authority: 'Bộ Giáo dục và Đào tạo',
          legal: 'Thông tư số 32/2018/TT-BGDĐT',
          date: '26/12/2018',
          version: 'Bản gốc năm 2018',
          pages: 85,
          scope: 'Lớp 3, lớp 4, lớp 5',
          desc: 'Cung cấp mục tiêu, yêu cầu cần đạt, năng lực tin học, nội dung giáo dục, phương pháp giáo dục và đánh giá kết quả giáo dục môn Tin học.',
          fileName: 'TL02-Chuong-trinh-GDPT-2018-Mon-Tin-hoc.pdf',
          citation: 'Bộ Giáo dục và Đào tạo (2018). Chương trình giáo dục phổ thông môn Tin học (Ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26 tháng 12 năm 2018 của Bộ trưởng Bộ Giáo dục và Đào tạo). Hà Nội.',
          blobUrl: b64ToBlobUrl('${tl02Base64}'),
          anchors: [
            { label: 'Mục tiêu cấp tiểu học', range: 'Trang 7', page: 7 },
            { label: 'Năng lực tin học cấp tiểu học', range: 'Trang 8–10', page: 8 },
            { label: 'Nội dung lớp 3', range: 'Trang 18–21', page: 18 },
            { label: 'Nội dung lớp 4', range: 'Trang 22–24', page: 22 },
            { label: 'Nội dung lớp 5', range: 'Trang 25–28', page: 25 },
            { label: 'Phương pháp giáo dục', range: 'Trang 63', page: 63 },
            { label: 'Đánh giá kết quả giáo dục', range: 'Trang 65', page: 65 }
          ]
        },
        {
          code: 'TL03',
          title: 'TL03 – Chương trình giáo dục phổ thông môn Công nghệ',
          shortTitle: 'Chương trình giáo dục phổ thông môn Công nghệ',
          authority: 'Bộ Giáo dục và Đào tạo',
          legal: 'Thông tư số 32/2018/TT-BGDĐT',
          date: '26/12/2018',
          version: 'Bản gốc năm 2018',
          pages: 58,
          scope: 'Lớp 3, lớp 4, lớp 5',
          desc: 'Cung cấp mục tiêu, yêu cầu cần đạt, năng lực công nghệ, nội dung giáo dục, phương pháp giáo dục và đánh giá kết quả giáo dục môn Công nghệ.',
          fileName: 'TL03-Chuong-trinh-GDPT-2018-Mon-Cong-nghe.pdf',
          citation: 'Bộ Giáo dục và Đào tạo (2018). Chương trình giáo dục phổ thông môn Công nghệ (Ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26 tháng 12 năm 2018 của Bộ trưởng Bộ Giáo dục và Đào tạo). Hà Nội.',
          blobUrl: b64ToBlobUrl('${tl03Base64}'),
          anchors: [
            { label: 'Mục tiêu cấp tiểu học', range: 'Trang 5', page: 5 },
            { label: 'Năng lực công nghệ cấp tiểu học', range: 'Trang 6–9', page: 6 },
            { label: 'Nội dung lớp 3', range: 'Trang 11–12', page: 11 },
            { label: 'Nội dung lớp 4', range: 'Trang 13', page: 13 },
            { label: 'Nội dung lớp 5', range: 'Trang 14–16', page: 14 },
            { label: 'Phương pháp giáo dục', range: 'Trang 48', page: 48 },
            { label: 'Đánh giá kết quả giáo dục', range: 'Trang 50', page: 50 }
          ]
        }
      ];

      function openPdfViewer(doc, page) {
        pdfModalCode.textContent = doc.code;
        pdfModalTitle.textContent = doc.shortTitle + ' (Trang ' + page + ')';
        pdfModalDownload.href = doc.blobUrl;
        pdfModalDownload.download = doc.fileName;
        pdfModalFrame.src = doc.blobUrl + '#page=' + page;
        pdfModalAnchors.innerHTML = '<p style="font-size:10.5px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;color:#164B82;margin-bottom:8px;">TRUY CẬP NHANH THEO NỘI DUNG</p>';
        doc.anchors.forEach(function (a) {
          var b = document.createElement('button');
          b.type = 'button';
          b.style.cssText = 'width:100%;text-align:left;padding:8px 10px;margin-bottom:6px;border:1px solid rgba(16,43,70,0.2);background:#F7F6F2;display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;font-weight:600;color:#102B46;';
          b.innerHTML = '<span>' + a.label + '</span><span style="padding:2px 6px;background:#D9A62E;color:#102B46;font-size:10px;font-weight:800;">' + a.range + '</span>';
          b.addEventListener('click', function () {
            pdfModalTitle.textContent = doc.shortTitle + ' (Trang ' + a.page + ')';
            pdfModalFrame.src = doc.blobUrl + '#page=' + a.page;
          });
          pdfModalAnchors.appendChild(b);
        });
        pdfModal.classList.add('open');
      }

      document.getElementById('pdfModalClose').addEventListener('click', function () {
        pdfModal.classList.remove('open');
      });

      function renderLibraryDocs(query) {
        var q = (query || '').trim().toLowerCase();
        var list = LIB_DOCS.filter(function (d) {
          if (!q) return true;
          var text = (d.code + ' ' + d.title + ' ' + d.scope + ' ' + d.desc + ' ' + d.anchors.map(function (a) { return a.label; }).join(' ')).toLowerCase();
          return text.indexOf(q) !== -1;
        });
        libSearchCount.textContent = 'Hiển thị ' + list.length + ' / 03 tài liệu';
        libDocsContainer.innerHTML = '';
        if (!list.length) {
          libDocsContainer.innerHTML = '<div style="background:#fff;border:2px solid #102B46;padding:32px;text-align:center;"><strong>Không tìm thấy tài liệu phù hợp.</strong></div>';
          return;
        }
        list.forEach(function (doc, idx) {
          var card = document.createElement('article');
          card.className = 'lib-doc-card';
          var bg = idx % 2 === 0 ? '#164B82' : '#102B46';
          var anchorsHtml = doc.anchors.map(function (a) {
            return '<button type="button" class="lib-anchor-btn" data-doc="' + doc.code + '" data-page="' + a.page + '"><span>' + a.label + '</span><span class="lib-anchor-page">' + a.range + '</span></button>';
          }).join('');
          card.innerHTML =
            '<div class="lib-doc-head" style="background:' + bg + ';">' +
              '<div style="display:flex;align-items:center;gap:10px;"><span style="padding:2px 10px;background:#D9A62E;color:#102B46;font-size:12px;font-weight:800;">' + doc.code + '</span><span style="font-size:11px;font-weight:700;letter-spacing:0.12em;color:#D9A62E;">BỘ GIÁO DỤC VÀ ĐÀO TẠO</span></div>' +
              '<div style="font-size:12px;font-weight:700;">' + doc.legal + ' • ' + doc.pages + ' trang • PDF</div>' +
            '</div>' +
            '<div class="lib-doc-body">' +
              '<div>' +
                '<div class="lib-cover-box" data-open-doc="' + doc.code + '">' +
                  '<div style="font-size:10px;font-weight:800;letter-spacing:0.1em;color:#164B82;border-bottom:2px solid #D9A62E;padding-bottom:8px;">BỘ GIÁO DỤC VÀ ĐÀO TẠO</div>' +
                  '<div><p style="font-size:12px;font-weight:800;color:#102B46;">' + doc.code + '</p><p style="margin-top:6px;font-size:13px;font-weight:700;color:#164B82;">' + doc.shortTitle + '</p></div>' +
                  '<div style="font-size:11px;font-weight:700;color:#102B46;background:#F7F6F2;padding:6px;">' + doc.pages + ' trang · ' + doc.version + '</div>' +
                '</div>' +
              '</div>' +
              '<div>' +
                '<h2 style="font-size:19px;font-weight:800;color:#102B46;">' + doc.title + '</h2>' +
                '<dl class="lib-meta-grid">' +
                  '<div><dt style="font-size:10px;font-weight:700;text-transform:uppercase;color:#164B82;">Cơ quan ban hành</dt><dd style="font-size:13px;font-weight:700;">' + doc.authority + '</dd></div>' +
                  '<div><dt style="font-size:10px;font-weight:700;text-transform:uppercase;color:#164B82;">Ngày ban hành</dt><dd style="font-size:13px;font-weight:700;">' + doc.date + '</dd></div>' +
                  '<div><dt style="font-size:10px;font-weight:700;text-transform:uppercase;color:#164B82;">Phiên bản</dt><dd style="font-size:13px;font-weight:700;">' + doc.version + '</dd></div>' +
                  '<div><dt style="font-size:10px;font-weight:700;text-transform:uppercase;color:#164B82;">Phạm vi nghiên cứu</dt><dd style="font-size:13px;font-weight:700;">' + doc.scope + '</dd></div>' +
                '</dl>' +
                '<p style="margin-top:14px;font-size:14.5px;color:rgba(16,43,70,0.9);">' + doc.desc + '</p>' +
                '<div style="margin-top:14px;padding-top:14px;border-top:1px solid rgba(16,43,70,0.15);">' +
                  '<p style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#164B82;margin-bottom:6px;">Truy cập nhanh theo nội dung</p>' +
                  '<div>' + anchorsHtml + '</div>' +
                '</div>' +
                '<div style="margin-top:16px;padding-top:14px;border-top:1px solid rgba(16,43,70,0.15);display:flex;flex-wrap:wrap;gap:10px;">' +
                  '<button type="button" class="lib-action-btn" data-open-doc="' + doc.code + '" style="background:#164B82;color:#fff;">XEM TÀI LIỆU</button>' +
                  '<a class="lib-action-btn" href="' + doc.blobUrl + '" download="' + doc.fileName + '" style="background:#D9A62E;color:#102B46;">TẢI PDF</a>' +
                  '<button type="button" class="lib-action-btn" data-detail-doc="' + doc.code + '" style="background:#fff;color:#102B46;">THÔNG TIN CHI TIẾT</button>' +
                  '<button type="button" class="lib-action-btn" data-copy-doc="' + doc.code + '" style="background:#fff;color:#102B46;">SAO CHÉP TRÍCH DẪN</button>' +
                '</div>' +
              '</div>' +
            '</div>';
          libDocsContainer.appendChild(card);
        });

        libDocsContainer.querySelectorAll('[data-open-doc]').forEach(function (el) {
          el.addEventListener('click', function () {
            var code = el.getAttribute('data-open-doc');
            var doc = LIB_DOCS.find(function (d) { return d.code === code; });
            if (doc) openPdfViewer(doc, 1);
          });
        });
        libDocsContainer.querySelectorAll('[data-doc][data-page]').forEach(function (el) {
          el.addEventListener('click', function () {
            var code = el.getAttribute('data-doc');
            var page = parseInt(el.getAttribute('data-page'), 10) || 1;
            var doc = LIB_DOCS.find(function (d) { return d.code === code; });
            if (doc) openPdfViewer(doc, page);
          });
        });
        libDocsContainer.querySelectorAll('[data-detail-doc]').forEach(function (el) {
          el.addEventListener('click', function () {
            var code = el.getAttribute('data-detail-doc');
            var doc = LIB_DOCS.find(function (d) { return d.code === code; });
            if (doc) openModal('THÔNG TIN CHI TIẾT · ' + doc.code, doc.title, doc.legal + ' · ' + doc.date, true, doc.desc, 'Trích dẫn chuẩn: ' + doc.citation, ['Cơ quan ban hành: ' + doc.authority, 'Phiên bản: ' + doc.version, 'Số trang: ' + doc.pages + ' trang (' + doc.scope + ')']);
          });
        });
        libDocsContainer.querySelectorAll('[data-copy-doc]').forEach(function (el) {
          el.addEventListener('click', function () {
            var code = el.getAttribute('data-copy-doc');
            var doc = LIB_DOCS.find(function (d) { return d.code === code; });
            if (!doc) return;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(doc.citation);
            }
            el.textContent = 'ĐÃ SAO CHÉP TRÍCH DẪN';
            setTimeout(function () { el.textContent = 'SAO CHÉP TRÍCH DẪN'; }, 2200);
          });
        });
      }

      var assistantView = document.getElementById('assistantView');

      function showLibraryView() {
        homeView.style.display = 'none';
        if (assistantView) assistantView.style.display = 'none';
        libraryView.style.display = 'block';
        renderLibraryDocs(libSearchInput ? libSearchInput.value : '');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      function showAssistantView() {
        homeView.style.display = 'none';
        libraryView.style.display = 'none';
        if (assistantView) assistantView.style.display = 'block';
        renderAssistantWorkspace();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      function showHomeView(scrollHash) {
        libraryView.style.display = 'none';
        if (assistantView) assistantView.style.display = 'none';
        homeView.style.display = 'block';
        if (scrollHash) {
          var t = document.querySelector(scrollHash);
          if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }

      /* Assistant (Module 02) Logic in Standalone HTML */
      var AI_SUBJECT_FILTERS = [
        { id: 'all', label: 'Tất cả' },
        { id: 'tin-hoc', label: 'Tin học' },
        { id: 'cong-nghe', label: 'Công nghệ' },
        { id: 'tong-the', label: 'Tổng thể' }
      ];
      var AI_GRADE_FILTERS = ['Tất cả', 'Lớp 3', 'Lớp 4', 'Lớp 5'];
      var selectedSubjectFilter = 'all';
      var selectedGradeFilter = 'Tất cả';

      var AI_PROMPT_GROUPS = [
        {
          id: 'truy-xuat', number: '01', title: 'Truy xuất',
          desc: 'Tìm kiếm chính xác mục tiêu, yêu cầu cần đạt hoặc thời lượng theo từng lớp.',
          prompts: [
            { id: 'tx-1', scope: 'Tin học · Lớp 3', text: 'Nêu đầy đủ các yêu cầu cần đạt của chủ đề "Làm quen với máy tính" trong Chương trình môn Tin học lớp 3 (CTGDPT 2018), kèm số trang trích dẫn từ tài liệu TL02.' },
            { id: 'tx-2', scope: 'Công nghệ · Lớp 4', text: 'Liệt kê mục tiêu và nội dung giáo dục thuộc chủ đề "Công nghệ và đời sống" ở môn Công nghệ lớp 4 theo văn bản TL03.' },
            { id: 'tx-3', scope: 'Tổng thể · Tiểu học', text: 'Theo Chương trình tổng thể (TL01), thời lượng giáo dục và kế hoạch dạy học môn Tin học và Công nghệ ở lớp 3, lớp 4, lớp 5 được quy định như thế nào?' }
          ]
        },
        {
          id: 'so-sanh', number: '02', title: 'So sánh',
          desc: 'Đối chiếu mức độ yêu cầu và biểu hiện năng lực giữa lớp 3, lớp 4 và lớp 5.',
          prompts: [
            { id: 'ss-1', scope: 'Tin học · Lớp 3–5', text: 'So sánh sự phát triển yêu cầu cần đạt về năng lực "Sử dụng và quản lý các phương tiện công nghệ thông tin và truyền thông" (NLa) môn Tin học qua lớp 3, lớp 4 và lớp 5.' },
            { id: 'ss-2', scope: 'Công nghệ · Lớp 3–5', text: 'Đối chiếu nội dung và mức độ yêu cầu thực hành thiết kế sản phẩm thủ công kỹ thuật ở môn Công nghệ lớp 3, lớp 4 và lớp 5 trong tài liệu TL03.' },
            { id: 'ss-3', scope: 'Liên môn · Tiểu học', text: 'So sánh định hướng phương pháp dạy học và hình thức đánh giá kết quả giáo dục giữa môn Tin học (TL02) và môn Công nghệ (TL03) ở cấp tiểu học.' }
          ]
        },
        {
          id: 'tong-hop', number: '03', title: 'Tổng hợp',
          desc: 'Hệ thống hóa các mạch nội dung, thành phần năng lực hoặc nguyên tắc đánh giá.',
          prompts: [
            { id: 'th-1', scope: 'Tin học · Tiểu học', text: 'Tổng hợp cấu trúc 05 thành phần năng lực tin học đặc thù (NLa đến NLe) và biểu hiện cụ thể ở cấp tiểu học dựa trên tài liệu TL02.' },
            { id: 'th-2', scope: 'Công nghệ · Tiểu học', text: 'Tổng hợp toàn bộ các mạch nội dung cốt lõi của môn Công nghệ từ lớp 3 đến lớp 5 thành bảng tóm tắt kèm căn cứ trang trong văn bản TL03.' },
            { id: 'th-3', scope: 'Tổng thể & Bộ môn', text: 'Tổng hợp các nguyên tắc đánh giá kết quả giáo dục cấp tiểu học từ Chương trình tổng thể (TL01) và cách cụ thể hóa trong môn Tin học, Công nghệ.' }
          ]
        },
        {
          id: 'phan-tich', number: '04', title: 'Phân tích',
          desc: 'Phân tích tính kế thừa theo chiều dọc và mối liên hệ với năng lực chung.',
          prompts: [
            { id: 'pt-1', scope: 'Tin học · Lớp 3–5', text: 'Phân tích tính kế thừa theo chiều dọc của mạch nội dung "Giải quyết vấn đề với sự trợ giúp của máy tính" từ lớp 3 lên lớp 4 và lớp 5.' },
            { id: 'pt-2', scope: 'Công nghệ · Lớp 3–5', text: 'Phân tích cách các yêu cầu cần đạt môn Công nghệ tiểu học góp phần hình thành năng lực giải quyết vấn đề và sáng tạo quy định trong Chương trình tổng thể (TL01).' },
            { id: 'pt-3', scope: 'Nghiên cứu sư phạm', text: 'Phân tích những điểm cần lưu ý khi đối chiếu giữa yêu cầu cần đạt và định hướng thiết bị dạy học tối thiểu môn Tin học và Công nghệ lớp 3, 4, 5.' }
          ]
        }
      ];

      var selectedPromptFilter = 'all';

      function renderAssistantWorkspace() {
        var subBox = document.getElementById('aiSubjectFilters');
        var gradeBox = document.getElementById('aiGradeFilters');
        var scopeSummary = document.getElementById('aiScopeSummary');
        var filterRow = document.getElementById('aiPromptFilterRow');
        var groupsEl = document.getElementById('aiPromptGroupsContainer');
        if (!subBox || !gradeBox || !scopeSummary || !filterRow || !groupsEl) return;

        subBox.innerHTML = '';
        AI_SUBJECT_FILTERS.forEach(function (sf) {
          var b = document.createElement('button');
          b.type = 'button';
          var act = sf.id === selectedSubjectFilter;
          b.style.cssText = 'padding:6px 8px;font-size:11.5px;font-weight:700;text-align:left;border:1px solid ' + (act ? '#102B46' : 'rgba(16,43,70,0.2)') + ';background:' + (act ? '#102B46' : '#fff') + ';color:' + (act ? '#D9A62E' : '#102B46') + ';';
          b.textContent = sf.label;
          b.addEventListener('click', function () { selectedSubjectFilter = sf.id; renderAssistantWorkspace(); });
          subBox.appendChild(b);
        });

        gradeBox.innerHTML = '';
        AI_GRADE_FILTERS.forEach(function (gf) {
          var gb = document.createElement('button');
          gb.type = 'button';
          var act = gf === selectedGradeFilter;
          gb.style.cssText = 'padding:6px 4px;font-size:11px;font-weight:700;text-align:center;border:1px solid ' + (act ? '#164B82' : 'rgba(16,43,70,0.2)') + ';background:' + (act ? '#164B82' : '#fff') + ';color:' + (act ? '#fff' : '#102B46') + ';';
          gb.textContent = gf;
          gb.addEventListener('click', function () { selectedGradeFilter = gf; renderAssistantWorkspace(); });
          gradeBox.appendChild(gb);
        });

        var subLabel = (AI_SUBJECT_FILTERS.find(function (x) { return x.id === selectedSubjectFilter; }) || AI_SUBJECT_FILTERS[0]).label;
        scopeSummary.textContent = 'Bộ lọc đang chọn: Môn ' + subLabel + ' · Khối ' + selectedGradeFilter;

        filterRow.innerHTML = '';
        var allBtn = document.createElement('button');
        allBtn.type = 'button';
        allBtn.style.cssText = 'padding:6px 11px;font-size:12px;font-weight:700;border:1px solid rgba(16,43,70,0.25);background:' + (selectedPromptFilter === 'all' ? '#102B46' : '#F7F6F2') + ';color:' + (selectedPromptFilter === 'all' ? '#D9A62E' : '#102B46') + ';';
        allBtn.textContent = 'Tất cả (04)';
        allBtn.addEventListener('click', function () { selectedPromptFilter = 'all'; renderAssistantWorkspace(); });
        filterRow.appendChild(allBtn);

        AI_PROMPT_GROUPS.forEach(function (g) {
          var fb = document.createElement('button');
          fb.type = 'button';
          fb.style.cssText = 'padding:6px 11px;font-size:12px;font-weight:700;border:1px solid rgba(16,43,70,0.25);background:' + (selectedPromptFilter === g.id ? '#164B82' : '#F7F6F2') + ';color:' + (selectedPromptFilter === g.id ? '#fff' : '#102B46') + ';';
          fb.textContent = g.title;
          fb.addEventListener('click', function () { selectedPromptFilter = g.id; renderAssistantWorkspace(); });
          filterRow.appendChild(fb);
        });

        groupsEl.innerHTML = '';
        var shown = selectedPromptFilter === 'all' ? AI_PROMPT_GROUPS : AI_PROMPT_GROUPS.filter(function (g) { return g.id === selectedPromptFilter; });
        shown.forEach(function (g) {
          var box = document.createElement('div');
          box.style.cssText = 'border:1px solid rgba(16,43,70,0.18);background:#fff;display:flex;flex-direction:column;';
          var itemsHtml = g.prompts.map(function (p) {
            return '<div style="padding:14px 16px;border-top:1px solid rgba(16,43,70,0.12);">' +
              '<p style="font-size:10.5px;font-weight:700;text-transform:uppercase;color:#164B82;">' + p.scope + '</p>' +
              '<p style="margin-top:4px;font-size:13px;color:#102B46;line-height:1.55;">' + p.text + '</p>' +
              '<div style="margin-top:10px;display:flex;justify-content:flex-end;">' +
                '<button type="button" data-copy-prompt="' + p.id + '" style="padding:5px 10px;background:#F7F6F2;border:1px solid rgba(16,43,70,0.25);font-size:11px;font-weight:800;text-transform:uppercase;color:#102B46;">Sao chép câu hỏi</button>' +
              '</div>' +
            '</div>';
          }).join('');
          box.innerHTML =
            '<div style="background:#102B46;color:#fff;padding:12px 16px;border-bottom:2px solid #D9A62E;display:flex;justify-content:space-between;align-items:baseline;">' +
              '<div><span style="font-size:10.5px;font-weight:800;color:#D9A62E;">NHÓM ' + g.number + '</span><h3 style="font-size:16px;font-weight:800;text-transform:uppercase;">' + g.title + '</h3></div>' +
              '<span style="font-size:11px;opacity:0.75;">' + g.prompts.length + ' câu mẫu</span>' +
            '</div>' +
            '<p style="padding:10px 16px;font-size:12px;color:rgba(16,43,70,0.8);">' + g.desc + '</p>' +
            itemsHtml;
          groupsEl.appendChild(box);
        });

        groupsEl.querySelectorAll('[data-copy-prompt]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var pid = btn.getAttribute('data-copy-prompt');
            var found = null;
            AI_PROMPT_GROUPS.forEach(function (g) {
              g.prompts.forEach(function (p) { if (p.id === pid) found = p; });
            });
            if (!found) return;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(found.text);
            }
            btn.textContent = 'Đã sao chép';
            btn.style.background = '#102B46';
            btn.style.color = '#D9A62E';
            setTimeout(function () {
              btn.textContent = 'Sao chép câu hỏi';
              btn.style.background = '#F7F6F2';
              btn.style.color = '#102B46';
            }, 2000);
          });
        });
      }

      document.querySelectorAll('[data-open-library]').forEach(function (btn) {
        btn.addEventListener('click', showLibraryView);
      });
      document.querySelectorAll('[data-open-assistant]').forEach(function (btn) {
        btn.addEventListener('click', showAssistantView);
      });
      document.getElementById('backToHomeBtn').addEventListener('click', function () {
        showHomeView('#trang-chu');
      });
      var aiBackBtn = document.getElementById('aiBackToHomeBtn');
      if (aiBackBtn) {
        aiBackBtn.addEventListener('click', function () {
          showHomeView('#trang-chu');
        });
      }
      document.querySelectorAll('.nav-link, .brand, .footer-links a, .mobile-nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
          var href = link.getAttribute('href');
          if (href && href.startsWith('#')) {
            showHomeView(href);
          }
        });
      });
      if (libSearchInput) {
        libSearchInput.addEventListener('input', function () {
          renderLibraryDocs(libSearchInput.value);
        });
      }
    })();
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(rootDir, 'public/UED_AI.html'), html, 'utf8');
fs.writeFileSync(path.join(rootDir, 'UED_AI.html'), html, 'utf8');
console.log('Generated updated standalone UED_AI.html (bytes:', Buffer.byteLength(html, 'utf8'), ')');
