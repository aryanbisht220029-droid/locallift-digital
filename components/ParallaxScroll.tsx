'use client';

import { useEffect } from 'react';

export default function ParallaxScroll() {
    useEffect(() => {
        const handleScroll = () => {
            const scrolled = window.scrollY;

            // Parallax for hero background
            const heroBackground = document.querySelector('.parallax-hero-bg') as HTMLElement;
            if (heroBackground) {
                heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
            }

            // Parallax for images
            const parallaxImages = document.querySelectorAll('.parallax-image') as NodeListOf<HTMLElement>;
            parallaxImages.forEach((img) => {
                const speed = parseFloat(img.dataset.speed || '0.3');
                const rect = img.getBoundingClientRect();
                const offset = rect.top + scrolled;
                const yPos = -(scrolled - offset) * speed;
                img.style.transform = `translateY(${yPos}px)`;
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return null;
}
