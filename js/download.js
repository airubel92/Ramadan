/* Project: Ramadan 2026 Website 
   File: download.js (Calendar to Image Conversion Logic)
*/

function downloadCalendar() {
    // যে সেকশনটি আমরা ছবি হিসেবে সেভ করতে চাই (ক্যালেন্ডার সেকশন)
    const calendarElement = document.getElementById('calendar-section');
    
    if (!calendarElement) {
        console.error("Calendar section not found!");
        return;
    }

    // বাটনের টেক্সট সাময়িকভাবে পরিবর্তন করা (ডাউনলোড চলাকালীন)
    const downloadBtn = document.querySelector('.btn');
    const originalText = downloadBtn.innerHTML;
    downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    downloadBtn.disabled = true;

    // html2canvas এর মাধ্যমে ইমেজ তৈরি
    html2canvas(calendarElement, {
        scale: 2, // ইমেজের কোয়ালিটি বাড়ানোর জন্য
        useCORS: true, // এক্সটার্নাল ইমেজের সাপোর্ট নিশ্চিত করতে
        backgroundColor: "#f9fbf9" // ওয়েবসাইটের ব্যাকগ্রাউন্ড কালারের সাথে মিল রেখে
    }).then(canvas => {
        // ইমেজ ফরম্যাটে রূপান্তর
        const imageData = canvas.toDataURL("image/png");
        
        // একটি অস্থায়ী লিঙ্ক তৈরি করে ডাউনলোড শুরু করা
        const downloadLink = document.createElement('a');
        downloadLink.href = imageData;
        downloadLink.download = 'Ramadan_Calendar_2026_Dhaka.png';
        
        // লিঙ্কে ক্লিক করে ডাউনলোড সম্পন্ন করা
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);

        // বাটন আগের অবস্থায় ফিরিয়ে আনা
        downloadBtn.innerHTML = originalText;
        downloadBtn.disabled = false;
    }).catch(err => {
        console.error("Download failed:", err);
        downloadBtn.innerHTML = originalText;
        downloadBtn.disabled = false;
        alert("দুঃখিত, ক্যালেন্ডারটি ডাউনলোড করা সম্ভব হচ্ছে না।");
    });
}