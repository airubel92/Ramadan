/* Project: Ramadan 2026 Website 
   File: planner.js (Checklist & LocalStorage Logic)
*/

document.addEventListener('DOMContentLoaded', () => {
    let currentDay = 1;
    const dayTabsContainer = document.getElementById('day-tabs');
    const currentDayLabel = document.getElementById('current-day-label');
    const allCheckboxes = document.querySelectorAll('.amol-check');

    // --- ১. ৩০ দিনের বাটন তৈরি করা ---
    function initDayTabs() {
        if (!dayTabsContainer) return;
        
        for (let i = 1; i <= 30; i++) {
            const btn = document.createElement('button');
            btn.className = `day-btn ${i === 1 ? 'active' : ''}`;
            btn.innerText = `রমজান ${i}`;
            btn.addEventListener('click', () => switchDay(i));
            dayTabsContainer.appendChild(btn);
        }
    }

    // --- ২. দিন পরিবর্তন করার লজিক ---
    function switchDay(day) {
        currentDay = day;
        if (currentDayLabel) currentDayLabel.innerText = day;

        // বাটনগুলোর একটিভ ক্লাস আপডেট
        document.querySelectorAll('.day-btn').forEach((btn, index) => {
            btn.classList.toggle('active', index + 1 === day);
        });

        // নতুন দিনের জন্য ডাটা লোড করা
        loadProgress();
    }

    // --- ৩. ডাটা সেভ করা (LocalStorage) ---
    function saveProgress() {
        allCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                const amolId = checkbox.getAttribute('data-id');
                // কি-টি এমনভাবে তৈরি যাতে প্রতিদিনের ডাটা আলাদা থাকে
                const storageKey = `ramadan2026_day_${currentDay}_amol_${amolId}`;
                localStorage.setItem(storageKey, checkbox.checked);
            });
        });
    }

    // --- ৪. ডাটা লোড করা ---
    function loadProgress() {
        allCheckboxes.forEach(checkbox => {
            const amolId = checkbox.getAttribute('data-id');
            const storageKey = `ramadan2026_day_${currentDay}_amol_${amolId}`;
            const savedValue = localStorage.getItem(storageKey);
            
            // যদি আগে সেভ করা থাকে তবে সেটি সেট করবে, নাহলে আনচেক থাকবে
            checkbox.checked = (savedValue === 'true');
        });
    }

    // কার্যক্রম শুরু করা
    initDayTabs();
    saveProgress();
    loadProgress();
});