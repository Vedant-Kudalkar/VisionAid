import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Camera, Eye, Zap, Shield, Users, Award, Menu, X } from 'lucide-react';

// --- ENHANCED CSS WITH GOD-LEVEL SCROLL ANIMATIONS ---
const styles = `
    /* --- CSS Variable Definitions for Theming --- */
    :root {
        --primary-blue: #2563eb;
        --primary-blue-dark: #1d4ed8;
        --primary-blue-light: #60a5fa;
        --text-color: #1f2937;
        --light-bg: #ffffff;
        --shadow-color: rgba(0, 0, 0, 0.08);
        --blue-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        --dark-bg: #111827;
    }
    
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        overflow-x: hidden;
    }

    /* ------------------------------------------------ */
    /* GOD-LEVEL SCROLL ANIMATIONS */
    /* ------------------------------------------------ */

    /* Fade Up Animation */
    .scroll-reveal {
        opacity: 0;
        transform: translateY(60px);
        transition: opacity 1.4s cubic-bezier(0.19, 1, 0.22, 1), 
                    transform 1.4s cubic-bezier(0.19, 1, 0.22, 1);
    }
    
    .scroll-reveal.visible {
        opacity: 1;
        transform: translateY(0);
    }

    /* Fade Left Animation */
    .scroll-reveal-left {
        opacity: 0;
        transform: translateX(-80px);
        transition: opacity 1.3s cubic-bezier(0.19, 1, 0.22, 1), 
                    transform 1.3s cubic-bezier(0.19, 1, 0.22, 1);
    }
    
    .scroll-reveal-left.visible {
        opacity: 1;
        transform: translateX(0);
    }

    /* Fade Right Animation */
    .scroll-reveal-right {
        opacity: 0;
        transform: translateX(80px);
        transition: opacity 1.3s cubic-bezier(0.19, 1, 0.22, 1), 
                    transform 1.3s cubic-bezier(0.19, 1, 0.22, 1);
    }
    
    .scroll-reveal-right.visible {
        opacity: 1;
        transform: translateX(0);
    }

    /* Scale Animation */
    .scroll-reveal-scale {
        opacity: 0;
        transform: scale(0.85);
        transition: opacity 1.4s cubic-bezier(0.19, 1, 0.22, 1), 
                    transform 1.4s cubic-bezier(0.19, 1, 0.22, 1);
    }
    
    .scroll-reveal-scale.visible {
        opacity: 1;
        transform: scale(1);
    }

    /* Rotate Animation */
    .scroll-reveal-rotate {
        opacity: 0;
        transform: rotate(-10deg) scale(0.9);
        transition: opacity 1.5s cubic-bezier(0.19, 1, 0.22, 1), 
                    transform 1.5s cubic-bezier(0.19, 1, 0.22, 1);
    }
    
    .scroll-reveal-rotate.visible {
        opacity: 1;
        transform: rotate(0) scale(1);
    }

    /* Staggered Children Animation */
    .scroll-reveal.staggered > .scroll-reveal-child {
        opacity: 0;
        transform: translateY(40px) scale(0.95);
        transition: opacity 1.2s cubic-bezier(0.19, 1, 0.22, 1), 
                    transform 1.2s cubic-bezier(0.19, 1, 0.22, 1);
    }

    .scroll-reveal.staggered.visible > .scroll-reveal-child {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
    
    /* Ultra Smooth Stagger Delays */
    .scroll-reveal.staggered.visible > .scroll-reveal-child:nth-child(1) { transition-delay: 0.15s; }
    .scroll-reveal.staggered.visible > .scroll-reveal-child:nth-child(2) { transition-delay: 0.3s; }
    .scroll-reveal.staggered.visible > .scroll-reveal-child:nth-child(3) { transition-delay: 0.45s; }
    .scroll-reveal.staggered.visible > .scroll-reveal-child:nth-child(4) { transition-delay: 0.6s; }
    .scroll-reveal.staggered.visible > .scroll-reveal-child:nth-child(5) { transition-delay: 0.75s; }
    .scroll-reveal.staggered.visible > .scroll-reveal-child:nth-child(6) { transition-delay: 0.9s; }

    /* Blur In Animation */
    .scroll-reveal-blur {
        opacity: 0;
        filter: blur(10px);
        transform: translateY(30px);
        transition: opacity 1.3s cubic-bezier(0.19, 1, 0.22, 1),
                    filter 1.3s cubic-bezier(0.19, 1, 0.22, 1),
                    transform 1.3s cubic-bezier(0.19, 1, 0.22, 1);
    }
    
    .scroll-reveal-blur.visible {
        opacity: 1;
        filter: blur(0);
        transform: translateY(0);
    }
    
    /* HERO VISUAL INITIAL ANIMATION */
    .hero-visual {
        position: relative;
        animation: heroEntrance 1.8s cubic-bezier(0.19, 1, 0.22, 1) 0.3s forwards;
        opacity: 0;
    }
    
    @keyframes heroEntrance {
        0% { 
            opacity: 0; 
            transform: translateY(120px) scale(0.9);
            filter: blur(8px);
        }
        70% { 
            opacity: 1; 
            transform: translateY(-15px) scale(1.02);
            filter: blur(0);
        }
        100% { 
            opacity: 1; 
            transform: translateY(0) scale(1);
            filter: blur(0);
        }
    }

    /* Navigation Enhancements */
    .nav {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        background-color: white;
        z-index: 1000;
        transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
    }

    .nav.nav-scrolled {
        background-color: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(12px) saturate(180%);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12); 
        border-bottom: 1px solid rgba(224, 231, 255, 0.4);
    }

    .nav-container {
        max-width: 1280px;
        margin: 0 auto;
        padding: 0 1.5rem;
    }

    .nav-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 80px;
    }

    .nav-brand {
        display: flex;
        align-items: center;
        transition: transform 0.3s cubic-bezier(0.19, 1, 0.22, 1);
        font-size: 1.5rem;
        font-weight: 800;
        color: var(--text-color);
    }

    .nav-brand:hover {
        transform: scale(1.05);
    }

    .nav-links {
        display: none;
        gap: 2rem;
    }

    .nav-links a {
        position: relative;
        color: var(--text-color);
        text-decoration: none;
        font-weight: 500;
        padding: 0.5rem 0;
        transition: color 0.3s ease, transform 0.3s cubic-bezier(0.19, 1, 0.22, 1);
        outline: none;
    }

    .nav-links a:hover {
        color: var(--primary-blue);
        transform: translateY(-2px);
    }
    
    .nav-links a::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 50%;
        width: 0;
        height: 3px;
        background: linear-gradient(90deg, var(--primary-blue), var(--primary-blue-light));
        box-shadow: 0 0 12px var(--primary-blue-light);
        transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
        transform: translateX(-50%);
        border-radius: 2px;
    }
    
    .nav-links a:hover::after,
    .nav-links a:focus::after {
        width: 100%;
    }
    
    .nav-links a[href="#camera"] {
        padding: 0.75rem 1.5rem;
        margin-left: 1rem;
        background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%);
        color: var(--light-bg);
        border-radius: 9999px;
        box-shadow: 0 4px 20px rgba(37, 99, 235, 0.4);
        font-weight: 600;
        transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1);
        transform: none;
    }

    .nav-links a[href="#camera"]:hover {
        background: linear-gradient(135deg, var(--primary-blue-dark) 0%, #1e3a8a 100%);
        transform: translateY(-3px);
        box-shadow: 0 8px 30px rgba(37, 99, 235, 0.6);
        color: var(--light-bg);
    }

    .nav-links a[href="#camera"]::after {
        content: none;
    }

    .nav-toggle {
        display: block;
        background: none;
        border: none;
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 0.375rem;
        color: var(--text-color);
        transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1);
    }
    
    .nav-toggle:hover {
        background-color: rgba(243, 244, 246, 0.8);
        transform: rotate(90deg);
    }

    .nav-mobile {
        position: absolute;
        top: 80px;
        left: 0;
        width: 100%;
        background-color: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(12px);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        padding: 0 1.5rem 1rem;
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55), 
                    padding 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
    
    .nav-mobile-open {
        max-height: 500px; 
        padding-top: 1rem; 
        border-top: 1px solid #e5e7eb;
    }

    .nav-mobile a {
        display: block;
        padding: 1rem 0.5rem;
        color: var(--text-color);
        text-decoration: none;
        font-size: 1.125rem;
        font-weight: 500;
        border-radius: 0.375rem;
        transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1);
        border-bottom: 1px solid #f3f4f6;
    }

    .nav-mobile a:hover,
    .nav-mobile a:focus {
        color: var(--primary-blue);
        background-color: #f0f4ff;
        transform: translateX(8px);
        outline: none;
    }

    @media (min-width: 768px) {
        .nav-links {
            display: flex;
        }
        .nav-toggle {
            display: none;
        }
        .nav-mobile {
            display: none;
        }
        .nav-container {
            padding: 0 2rem;
        }
        .hero-content h1 {
            font-size: 3.75rem;
        }
    }

    /* Hero Section */
    .hero {
        padding-top: 6rem;
        padding-bottom: 4rem;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        min-height: 100vh;
        display: flex;
        align-items: center;
        position: relative;
        overflow: hidden;
    }

    .hero::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: 
            radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
        animation: gradientShift 15s ease infinite;
    }

    @keyframes gradientShift {
        0%, 100% { opacity: 0.5; }
        50% { opacity: 0.8; }
    }
    
    .hero-container {
        max-width: 1280px;
        margin: 0 auto;
        padding: 0 1rem;
        position: relative;
        z-index: 1;
    }

    .hero-grid {
        display: grid;
        gap: 3rem;
        align-items: center;
    }

    @media (min-width: 768px) {
        .hero-grid {
            grid-template-columns: 1fr 1fr;
        }
    }

    .hero-content h1 {
        font-size: 3rem;
        font-weight: bold;
        color: #ffffff;
        margin-bottom: 1.5rem;
        line-height: 1.2;
        text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    }

    .hero-content h1 .highlight {
        color: #fbbf24;
        background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }

    .hero-content p {
        font-size: 1.25rem;
        color: rgba(255, 255, 255, 0.95);
        margin-bottom: 2rem;
        line-height: 1.6;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    }

    .hero-buttons {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    @media (min-width: 640px) {
        .hero-buttons {
            flex-direction: row;
        }
    }

    .btn {
        padding: 0.75rem 2rem;
        border-radius: 0.5rem;
        font-weight: 600;
        text-decoration: none;
        text-align: center;
        transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1);
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    }

    .btn-primary {
        background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
        color: #111827;
    }

    .btn-primary:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 25px rgba(251, 191, 36, 0.4);
    }

    .btn-secondary {
        background: rgba(255, 255, 255, 0.15);
        color: white;
        border: 2px solid rgba(255, 255, 255, 0.3);
        backdrop-filter: blur(10px);
    }

    .btn-secondary:hover {
        background: rgba(255, 255, 255, 0.25);
        transform: translateY(-3px);
    }

    .hero-card {
        background: rgba(255, 255, 255, 0.95);
        padding: 2rem;
        border-radius: 1.5rem;
        box-shadow: 0 25px 50px rgba(0,0,0,0.2);
        text-align: center;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.3);
    }

    .hero-pulse {
        position: absolute;
        top: -1.5rem;
        right: -1.5rem;
        background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
        border-radius: 50%;
        padding: 1rem;
        box-shadow: 0 8px 30px rgba(251, 191, 36, 0.5);
        animation: pulse 2s ease-in-out infinite;
    }

    @keyframes pulse {
        0%, 100% { 
            opacity: 1; 
            transform: scale(1);
        }
        50% { 
            opacity: 0.7; 
            transform: scale(1.1);
        }
    }

    /* Sections */
    .section {
        padding: 5rem 1rem;
        position: relative;
    }

    .section-white {
        background: linear-gradient(to bottom, #ffffff 0%, #f9fafb 100%);
    }

    .section-blue {
        background: linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%);
    }

    .container {
        max-width: 1280px;
        margin: 0 auto;
    }

    .section-header {
        text-align: center;
        margin-bottom: 4rem;
    }

    .section-title {
        font-size: 2.5rem;
        font-weight: bold;
        color: #111827;
        margin-bottom: 1rem;
        background: linear-gradient(135deg, #111827 0%, #374151 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }

    .section-subtitle {
        font-size: 1.25rem;
        color: #4b5563;
        max-width: 48rem;
        margin: 0 auto;
        line-height: 1.7;
    }

    .stats-grid {
        display: grid;
        gap: 2rem;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    }

    .stat-card {
        background: linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%);
        padding: 2.5rem;
        border-radius: 1rem;
        text-align: center;
        box-shadow: 0 8px 30px rgba(0,0,0,0.08);
        transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
        border: 1px solid rgba(37, 99, 235, 0.1);
    }

    .stat-card:hover {
        box-shadow: 0 15px 40px rgba(37, 99, 235, 0.15);
        transform: translateY(-8px) scale(1.02);
        border-color: rgba(37, 99, 235, 0.2);
    }

    .stat-number {
        font-size: 2.5rem;
        font-weight: bold;
        background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        margin-bottom: 0.5rem;
    }

    .stat-label {
        color: #374151;
        font-weight: 600;
        font-size: 1.1rem;
    }

    /* Camera Section */
    .camera-container {
        max-width: 80rem;
        margin: 0 auto;
        padding: 0 1rem;
    }

    .camera-card {
        background: rgba(255, 255, 255, 0.95);
        border-radius: 1.5rem;
        box-shadow: 0 25px 50px rgba(0,0,0,0.15);
        padding: 2.5rem;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.3);
    }

    .camera-view {
        position: relative;
        background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
        border-radius: 1rem;
        overflow: hidden;
        padding-top: 56.25%;
        margin-bottom: 1.5rem;
        box-shadow: inset 0 2px 20px rgba(0, 0, 0, 0.3);
    }

    .camera-content {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .camera-status {
        text-align: center;
    }

    .camera-icon-active {
        animation: pulse 2s ease-in-out infinite;
    }

    .camera-live-badge {
        position: absolute;
        top: 1rem;
        left: 1rem;
        background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 9999px;
        font-size: 0.875rem;
        font-weight: 700;
        display: flex;
        align-items: center;
        box-shadow: 0 4px 15px rgba(220, 38, 38, 0.5);
    }

    .camera-live-dot {
        height: 0.5rem;
        width: 0.5rem;
        background: white;
        border-radius: 50%;
        margin-right: 0.5rem;
        animation: pulse 2s ease-in-out infinite;
    }

    .camera-overlay {
        position: absolute;
        bottom: 1rem;
        left: 1rem;
        right: 1rem;
        background: rgba(0, 0, 0, 0.85);
        backdrop-filter: blur(10px);
        color: white;
        padding: 1.25rem;
        border-radius: 0.75rem;
        border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .camera-buttons {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 1rem;
        margin-bottom: 1.5rem;
    }

    @media (min-width: 640px) {
        .camera-buttons {
            flex-direction: row;
        }
    }

    .btn-camera {
        padding: 0.875rem 2rem;
        border-radius: 0.75rem;
        font-weight: 600;
        border: none;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1);
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    }

    .btn-camera:hover:not(:disabled) {
        transform: translateY(-3px);
        box-shadow: 0 8px 25px rgba(0,0,0,0.3);
    }
    
    .btn-camera:focus {
        outline: 3px solid var(--primary-blue-light);
        outline-offset: 2px;
    }

    .btn-camera:disabled {
        cursor: not-allowed;
        opacity: 0.5;
    }

    .btn-stop {
        background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
        color: white;
    }

    .btn-start {
        background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
        color: white;
    }

    .btn-capture {
        background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
        color: white;
    }

    .btn-capture:disabled {
        background: #d1d5db;
        color: #6b7280;
    }

    .camera-note {
        background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
        padding: 1.25rem;
        border-radius: 0.75rem;
        border-left: 4px solid #2563eb;
        text-align: center;
    }

    .camera-note p {
        font-size: 0.95rem;
        color: #374151;
        line-height: 1.6;
    }

    /* Features */
    .features-grid {
        display: grid;
        gap: 2rem;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    }

    .feature-card {
        background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%);
        padding: 2.5rem;
        border-radius: 1rem;
        transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
        box-shadow: 0 8px 30px rgba(0,0,0,0.08);
        border: 1px solid rgba(0, 0, 0, 0.05);
    }

    .feature-card:hover {
        box-shadow: 0 15px 40px rgba(37, 99, 235, 0.15);
        transform: translateY(-10px) scale(1.02);
        border-color: rgba(37, 99, 235, 0.2);
    }

    .feature-icon {
        color: #2563eb;
        margin-bottom: 1.5rem;
        transition: transform 0.4s cubic-bezier(0.19, 1, 0.22, 1);
    }

    .feature-card:hover .feature-icon {
        transform: scale(1.1) rotate(5deg);
    }

    .feature-title {
        font-size: 1.375rem;
        font-weight: bold;
        color: #111827;
        margin-bottom: 1rem;
    }

    .feature-description {
        color: #4b5563;
        line-height: 1.7;
    }

    /* Testimonials */
    .testimonials-grid {
        display: grid;
        gap: 2rem;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    }

    .testimonial-card {
        background: rgba(255, 255, 255, 0.95);
        padding: 2.5rem;
        border-radius: 1rem;
        box-shadow: 0 8px 30px rgba(0,0,0,0.1);
        transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
        border: 1px solid rgba(255, 255, 255, 0.3);
        backdrop-filter: blur(10px);
    }

    .testimonial-card:hover {
        box-shadow: 0 15px 40px rgba(0,0,0,0.15);
        transform: translateY(-8px) scale(1.02);
    }

    .rating {
        display: flex;
        margin-bottom: 1rem;
    }

    .star {
        height: 1.25rem;
        width: 1.25rem;
        fill: #fbbf24;
        color: #fbbf24;
        transition: transform 0.3s;
    }

    .testimonial-card:hover .star {
        transform: scale(1.2);
    }

    .testimonial-content {
        color: #374151;
        margin-bottom: 1.5rem;
        font-style: italic;
        line-height: 1.7;
        font-size: 1.05rem;
    }

    .testimonial-name {
        font-weight: bold;
        color: #111827;
        font-size: 1.1rem;
    }

    .testimonial-role {
        font-size: 0.95rem;
        color: #6b7280;
    }

    /* Contact Form */
    .contact-container {
        max-width: 56rem;
        margin: 0 auto;
        padding: 0 1rem;
    }

    .contact-form {
        background: linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%);
        padding: 3rem;
        border-radius: 1.5rem;
        box-shadow: 0 25px 50px rgba(0,0,0,0.1);
        border: 1px solid rgba(37, 99, 235, 0.1);
    }

    .form-group {
        margin-bottom: 1.5rem;
    }

    .form-label {
        display: block;
        color: #374151;
        font-weight: 600;
        margin-bottom: 0.5rem;
        font-size: 1.05rem;
    }

    .form-input {
        width: 100%;
        padding: 0.875rem 1.25rem;
        border-radius: 0.75rem;
        border: 2px solid #e5e7eb;
        transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1);
        font-size: 1rem;
    }

    .form-input:focus {
        outline: none;
        border-color: #2563eb;
        box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.15);
        transform: translateY(-2px);
    }

    .form-textarea {
        width: 100%;
        padding: 0.875rem 1.25rem;
        border-radius: 0.75rem;
        border: 2px solid #e5e7eb;
        resize: none;
        transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1);
        font-size: 1rem;
    }

    .form-textarea:focus {
        outline: none;
        border-color: #2563eb;
        box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.15);
        transform: translateY(-2px);
    }

    .form-button {
        width: 100%;
        background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
        color: white;
        font-weight: 600;
        padding: 1rem;
        border-radius: 0.75rem;
        border: none;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1);
        box-shadow: 0 8px 25px rgba(37, 99, 235, 0.3);
        font-size: 1.05rem;
    }

    .form-button:hover {
        background: linear-gradient(135deg, #1d4ed8 0%, #6d28d9 100%);
        transform: translateY(-3px);
        box-shadow: 0 12px 35px rgba(37, 99, 235, 0.4);
    }
    
    .form-button:focus {
        outline: 3px solid var(--primary-blue-light);
        outline-offset: 2px;
    }

    /* Footer */
    .footer {
        background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
        color: white;
        padding: 4rem 1rem;
        position: relative;
        overflow: hidden;
    }

    .footer::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: 
            radial-gradient(circle at 30% 50%, rgba(37, 99, 235, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 70% 50%, rgba(124, 58, 237, 0.1) 0%, transparent 50%);
    }

    .footer-container {
        max-width: 1280px;
        margin: 0 auto;
        position: relative;
        z-index: 1;
    }

    .footer-grid {
        display: grid;
        gap: 3rem;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    }

    .footer-brand {
        display: flex;
        align-items: center;
        margin-bottom: 1rem;
        transition: transform 0.3s;
    }

    .footer-brand:hover {
        transform: scale(1.05);
    }

    .footer-brand span {
        margin-left: 0.5rem;
        font-size: 1.375rem;
        font-weight: bold;
    }

    .footer-description {
        color: #cbd5e1;
        line-height: 1.7;
    }

    .footer-title {
        font-weight: bold;
        margin-bottom: 1.5rem;
        font-size: 1.25rem;
        color: #f1f5f9;
    }

    .footer-list {
        list-style: none;
    }

    .footer-list li {
        margin-bottom: 0.75rem;
    }

    .footer-link {
        color: #cbd5e1;
        text-decoration: none;
        transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1);
        display: inline-block;
    }

    .footer-link:hover {
        color: #60a5fa;
        transform: translateX(5px);
    }

    .footer-contact {
        color: #cbd5e1;
    }

    .footer-contact li {
        margin-bottom: 0.75rem;
        line-height: 1.6;
    }

    .footer-bottom {
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        margin-top: 3rem;
        padding-top: 2rem;
        text-align: center;
        color: #94a3b8;
    }
`

// ----------------------------------------------------------------------
// --- REACT HOOK FOR SCROLL REVEAL LOGIC (The Engine) ⚙️ ---
// ----------------------------------------------------------------------

/**
 * Custom hook to manage the Intersection Observer for scroll-based animations.
 * This detects when an element enters the viewport.
 */
const useScrollReveal = (options = { threshold: 0.15, rootMargin: '0px 0px -15% 0px' }) => {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);
    
    const callback = useCallback((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // When element enters viewport, set visible and stop observing
                setIsVisible(true);
                observer.unobserve(entry.target);
            }
        });
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(callback, options);
        if (ref.current) {
            observer.observe(ref.current);
        }
        
        // Clean up the observer
        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [ref, callback, options]);

    return [ref, isVisible];
};

// ----------------------------------------------------------------------
// --- SCROLL REVEAL WRAPPER COMPONENT (The Wrapper) ---
// ----------------------------------------------------------------------

/**
 * A wrapper component that automatically applies the scroll-reveal classes
 * based on its visibility in the viewport.
 */
const ScrollReveal = ({ children, className = '', stagger = false, ...props }) => {
    const [ref, isVisible] = useScrollReveal();
    
    // Dynamically generate classes
    let classList = 'scroll-reveal';
    if (className) classList += ` ${className}`;
    if (stagger) classList += ' staggered';
    if (isVisible) classList += ' visible';

    return (
        <div ref={ref} className={classList} {...props}>
            {children}
        </div>
    );
};


// ----------------------------------------------------------------------
// --- COMPONENTS (Updated to include ScrollReveal wrappers) ---
// ----------------------------------------------------------------------

// Navigation Component (JS logic added for sticky/scrolled nav)
const Navigation = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const mobileMenuClass = isMenuOpen ? "nav-mobile nav-mobile-open" : "nav-mobile";
    const navClass = isScrolled ? "nav nav-scrolled" : "nav";

    return (
        <nav className={navClass}>
            <div className="nav-container">
                <div className="nav-content">
                    <div className="nav-brand">
                        <Eye style={{ height: '32px', width: '32px', color: '#2563eb' }} />
                        <span>VisionAssist</span>
                    </div>
                    <div className="nav-links">
                        <a href="#home">Home</a>
                        <a href="#about">About</a>
                        <a href="#camera">Try It</a>
                        <a href="#features">Features</a>
                        <a href="#contact">Contact</a>
                    </div>
                    <button className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X style={{ height: '24px', width: '24px' }} /> : <Menu style={{ height: '24px', width: '24px' }} />}
                    </button>
                </div>
                
                <div className={mobileMenuClass}>
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#camera">Try It</a>
                    <a href="#features">Features</a>
                    <a href="#contact">Contact</a>
                </div>
            </div>
        </nav>
    );
};

// Hero Section Component (The main content uses ScrollReveal)
const HeroSection = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-container">
                <div className="hero-grid">
                    <ScrollReveal className="hero-content"> {/* Main content reveals */}
                        <h1>
                            See The World Through
                            <span className="highlight"> AI Vision</span>
                        </h1>
                        <p>
                            Empowering the visually challenged with intelligent object detection and real-time audio feedback. Your eyes in the digital world.
                        </p>
                        <div className="hero-buttons">
                            <a href="#camera" className="btn btn-primary">Get Started</a>
                            <a href="#about" className="btn btn-secondary">Learn More</a>
                        </div>
                    </ScrollReveal>
                    {/* The hero-visual has a special CSS keyframe animation for initial load */}
                    <div className="hero-visual">
                        <div className="hero-card">
                            <Eye style={{ height: '192px', width: '192px', color: '#2563eb', margin: '0 auto' }} />
                        </div>
                        <div className="hero-pulse">
                            <Zap style={{ height: '32px', width: '32px', color: 'white' }} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// About Section Component (Uses stagger for stats)
const AboutSection = () => {
    return (
        <section id="about" className="section section-white">
            <ScrollReveal> {/* Wrap the content to reveal the whole section */}
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">About VisionAssist</h2>
                        <p className="section-subtitle">
                            We believe technology should be accessible to everyone. Our AI-powered solution helps visually challenged individuals navigate their environment with confidence.
                        </p>
                    </div>
                    {/* Use stagger to reveal cards one after another */}
                    <ScrollReveal className="stats-grid" stagger>
                        <div className="stat-card scroll-reveal-child">
                            <div className="stat-number">1000+</div>
                            <div className="stat-label">Active Users</div>
                        </div>
                        <div className="stat-card scroll-reveal-child">
                            <div className="stat-number">98%</div>
                            <div className="stat-label">Accuracy Rate</div>
                        </div>
                        <div className="stat-card scroll-reveal-child">
                            <div className="stat-number">24/7</div>
                            <div className="stat-label">Availability</div>
                        </div>
                    </ScrollReveal>
                </div>
            </ScrollReveal>
        </section>
    );
};

// Camera Section Component
const CameraSection = () => {
  const [status, setStatus] = useState("Not connected");
  const [targets, setTargets] = useState("");
  const [isActive, setIsActive] = useState(false);
  const videoRef = useRef(null);
  const wsRef = useRef(null);
  const streamRef = useRef(null);

  // Start Camera and WebSocket Connection
  const handleStartCamera = async () => {
    if (isActive) {
      // Stop camera and disconnect websocket
      setIsActive(false);
      if (wsRef.current) wsRef.current.close();
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      setStatus("❌ Disconnected from backend");
      return;
    }

    // Parse user input objects
    const targetObjects = targets
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    if (targetObjects.length === 0) {
      alert("Enter at least one object!");
      return;
    }

    try {
      // Connect WebSocket
      const ws = new WebSocket("ws://localhost:8000/ws");
      wsRef.current = ws;

      ws.onopen = () => {
        setStatus("✅ Connected to backend");
        ws.send(JSON.stringify({ target_objects: targetObjects }));
        setIsActive(true);
      };

      ws.onclose = () => setStatus("❌ Disconnected from backend");
      ws.onerror = () => setStatus("⚠️ WebSocket error");

      ws.onmessage = (event) => {
        // Play received audio feedback
        const audioBlob = new Blob([event.data], { type: "audio/wav" });
        const audio = new Audio(URL.createObjectURL(audioBlob));
        audio.play();
      };

      // Access camera
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;

      await new Promise((resolve) => {
        if (videoRef.current) videoRef.current.onloadedmetadata = resolve;
      });

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      // Send frames to backend every 7 seconds
      const interval = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN && videoRef.current) {
          canvas.width = videoRef.current.videoWidth;
          canvas.height = videoRef.current.videoHeight;
          ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

          canvas.toBlob(
            (blob) => {
              if (blob) blob.arrayBuffer().then((buffer) => ws.send(buffer));
            },
            "image/jpeg",
            0.6
          );
        }
      }, 7000);

      // Cleanup when disconnected
      ws.onclose = () => {
        clearInterval(interval);
        setStatus("❌ Disconnected from backend");
        setIsActive(false);
      };
    } catch (err) {
      console.error("Camera error:", err);
      setStatus("🚫 Camera access denied or unavailable");
    }
  };

  return (
    <section id="camera" className="section section-blue">
      <ScrollReveal>
        <div className="camera-container">
          <div className="section-header">
            <h2 className="section-title">Try Our AI Vision System</h2>
            <p className="section-subtitle">
              Point your camera at any object and get instant audio feedback
            </p>
          </div>

          <div
            className="camera-card"
            style={{ maxWidth: "720px", margin: "0 auto", textAlign: "center" }}
          >
            <div className="camera-view" style={{ marginBottom: "1rem" }}>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                style={{
                  width: "100%",
                  borderRadius: "12px",
                  border: "2px solid #1e293b",
                  display: isActive ? "block" : "none",
                }}
              />
              {!isActive && (
                <div className="camera-status">
                  <Camera
                    style={{
                      height: "96px",
                      width: "96px",
                      color: "#4b5563",
                      margin: "0 auto 1rem",
                    }}
                  />
                  <p style={{ color: "#9ca3af", fontSize: "1.25rem" }}>
                    Camera Ready
                  </p>
                  <p style={{ color: "#6b7280", marginTop: "0.5rem" }}>
                    Enter objects and click start to begin detection
                  </p>
                </div>
              )}
            </div>

            <div className="camera-input" style={{ marginBottom: "1rem" }}>
              <label
                htmlFor="target"
                style={{
                  display: "block",
                  color: "white",
                  fontWeight: 500,
                  marginBottom: "0.25rem",
                }}
              >
                Enter objects to detect (comma-separated):
              </label>
              <input
                type="text"
                id="target"
                value={targets}
                onChange={(e) => setTargets(e.target.value)}
                placeholder="person,dog"
                style={{
                  width: "100%",
                  padding: "0.6rem",
                  borderRadius: "8px",
                  border: "1px solid #374151",
                  backgroundColor: "#0f172a",
                  color: "white",
                }}
              />
            </div>

            <div className="camera-buttons" style={{ marginBottom: "1rem" }}>
              <button
                id="startBtn"
                onClick={handleStartCamera}
                className={`btn-camera ${isActive ? "btn-stop" : "btn-start"}`}
                style={{
                  padding: "0.75rem 1.5rem",
                  borderRadius: "8px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {isActive ? "Stop Camera" : "Start Camera"}
              </button>
            </div>

            <p
              id="status"
              style={{
                color: "#9ca3af",
                marginTop: "0.75rem",
                fontSize: "0.95rem",
              }}
            >
              {status}
            </p>

            <div className="camera-note" style={{ marginTop: "1rem" }}>
              <p>
                <strong>Note:</strong> Once activated, the camera will send
                frames to your AI backend for object detection and play audio
                feedback automatically.
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};

// Features Section Component (Uses stagger for features grid)
const FeaturesSection = () => {
    const features = [
        {
            icon: <Camera style={{ height: '48px', width: '48px' }} />,
            title: "Real-Time Detection",
            description: "Instant object recognition with our advanced AI model trained on thousands of everyday items"
        },
        
        {
            icon: <Shield style={{ height: '48px', width: '48px' }} />,
            title: "Privacy First",
            description: "Your data stays secure. All processing happens locally with no storage of personal information"
        },
        {
            icon: <Users style={{ height: '48px', width: '48px' }} />,
            title: "User Friendly",
            description: "Designed with accessibility in mind, featuring intuitive voice commands and simple navigation"
        },
        
        {
            icon: <Eye style={{ height: '48px', width: '48px' }} />,
            title: "Multi-Object Support",
            description: "Detect and describe multiple objects simultaneously with spatial positioning information"
        }
    ];

    return (
        <section id="features" className="section section-white">
            <ScrollReveal>
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Powerful Features</h2>
                        <p className="section-subtitle">
                            Everything you need for confident, independent navigation
                        </p>
                    </div>
                    
                    <ScrollReveal className="features-grid" stagger>
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card scroll-reveal-child">
                                <div className="feature-icon">{feature.icon}</div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </ScrollReveal>
                </div>
            </ScrollReveal>
        </section>
    );
};

// Testimonials Section Component (Uses stagger for testimonials grid)
const TestimonialsSection = () => {
    const testimonials = [
        {
            name: "Sarah Johnson",
            role: "Teacher",
            content: "VisionAssist has transformed how I navigate my classroom. The accuracy and speed are incredible!",
            rating: 5
        },
        {
            name: "Michael Chen",
            role: "Software Developer",
            content: "As a visually impaired developer, this tool helps me work more independently. Highly recommended!",
            rating: 5
        },
        {
            name: "Emily Rodriguez",
            role: "Student",
            content: "This technology has given me so much confidence. I can explore new places without constant assistance.",
            rating: 5
        }
    ];

    return (
        <section className="section section-blue">
            <ScrollReveal>
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">What Our Users Say</h2>
                        <p className="section-subtitle">
                            Real stories from people who use VisionAssist every day
                        </p>
                    </div>
                    
                    <ScrollReveal className="testimonials-grid" stagger>
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="testimonial-card scroll-reveal-child">
                                <div className="rating">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <svg key={i} className="star" viewBox="0 0 20 20">
                                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                        </svg>
                                    ))}
                                </div>
                                <p className="testimonial-content">"{testimonial.content}"</p>
                                <div>
                                    <p className="testimonial-name">{testimonial.name}</p>
                                    <p className="testimonial-role">{testimonial.role}</p>
                                </div>
                            </div>
                        ))}
                    </ScrollReveal>
                </div>
            </ScrollReveal>
        </section>
    );
};

// Contact Section Component
const ContactSection = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id="contact" className="section section-white">
            <ScrollReveal>
                <div className="contact-container">
                    <div className="section-header">
                        <h2 className="section-title">Get In Touch</h2>
                        <p className="section-subtitle">
                            Have questions? We'd love to hear from you
                        </p>
                    </div>
                    
                    <div className="contact-form">
                        <div className="form-group">
                            <label className="form-label">Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="Enter your name"
                            />
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="Enter your email"
                            />
                        </div>
                        
                        <div className="form-group">
                            <label className="form-label">Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows={5}
                                className="form-textarea"
                                placeholder="How can we help you?"
                            />
                        </div>
                        
                        <button onClick={handleSubmit} className="form-button">
                            Send Message
                        </button>
                    </div>
                </div>
            </ScrollReveal>
        </section>
    );
};

// Footer Component
const Footer = () => {
    return (
        <footer className="footer">
            <ScrollReveal>
                <div className="footer-container">
                    <div className="footer-grid">
                        <div>
                            <div className="footer-brand">
                                <Eye style={{ height: '32px', width: '32px', color: '#60a5fa' }} />
                                <span>VisionAssist</span>
                            </div>
                            <p className="footer-description">
                                Empowering visually challenged individuals through AI technology
                            </p>
                        </div>
                        
                        <div>
                            <h3 className="footer-title">Quick Links</h3>
                            <ul className="footer-list">
                                <li><a href="#home" className="footer-link">Home</a></li>
                                <li><a href="#about" className="footer-link">About</a></li>
                                <li><a href="#camera" className="footer-link">Try It</a></li>
                                <li><a href="#features" className="footer-link">Features</a></li>
                            </ul>
                        </div>
                        
                        <div>
                            <h3 className="footer-title">Support</h3>
                            <ul className="footer-list">
                                <li><a href="#" className="footer-link">Help Center</a></li>
                                <li><a href="#" className="footer-link">Documentation</a></li>
                                <li><a href="#" className="footer-link">Privacy Policy</a></li>
                                <li><a href="#" className="footer-link">Terms of Service</a></li>
                            </ul>
                        </div>
                        
                        <div>
                            <h3 className="footer-title">Contact</h3>
                            <ul className="footer-list footer-contact">
                                <li>Email: vedant28kudalkar@gmail.com</li>
                                <li>Phone: +91 961957 0114</li>
                                <li>Address: Vellore Institute of Technology, Chennai</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div className="footer-bottom">
                        <p>&copy; 2025 VisionAssist. All rights reserved. Built with love for accessibility.</p>
                    </div>
                </div>
            </ScrollReveal>
        </footer>
    );
};

// Main App Component
const App = () => {
    return (
        <>
            <style>{styles}</style>
            <div>
                <Navigation />
                <HeroSection />
                <AboutSection />
                <CameraSection />
                <FeaturesSection />
                <TestimonialsSection />
                <ContactSection />
                <Footer />
            </div>
        </>
    );
};


export default App;