/* Project: Ramadan 2026 Website 
   File: main.js (Navigation & General Logic)
*/

document.addEventListener('DOMContentLoaded', () => {
    // --- ১. মোবাইল মেনু টগল (Mobile Menu Toggle) ---
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            // মেনু ওপেন বা ক্লোজ করার জন্য 'active' ক্লাস টগল করা
            navLinks.classList.toggle('active');
            
            // মোবাইল ভিউতে মেনুর স্টাইল ঠিক করা
            if (navLinks.classList.contains('active')) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = '#004d40';
                navLinks.style.padding = '20px';
                navLinks.style.borderBottom = '3px solid #d4af37';
            } else {
                navLinks.style.display = 'none';
            }
        });
    }

    // --- ২. একটিভ পেজ হাইলাইটার (Active Page Link) ---
    // বর্তমানে কোন পেজে আছেন তা স্বয়ংক্রিয়ভাবে শনাক্ত করবে
    const currentPath = window.location.pathname.split("/").pop();
    const allLinks = document.querySelectorAll('.nav-links li a');

    allLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (currentPath === linkPath) {
            link.classList.add('active');
        } else if (currentPath === "" && linkPath === "index.html") {
            // যদি ইউজার রুট ডোমেইনে থাকে তবে হোম হাইলাইট হবে
            link.classList.add('active');
        }
    });

    // --- ৩. স্মুথ স্ক্রলিং (Smooth Scrolling) ---
    // পেজের ভেতর কোনো লিঙ্কে ক্লিক করলে তা স্মুথলি যাবে
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- ৪. স্ক্রল ইফেক্ট (Navbar Sticky Shadow) ---
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });
});