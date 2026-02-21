/* Project: Ramadan 2026 Website 
   File: zakat.js (Real-time Zakat Calculation Logic)
*/

document.addEventListener('DOMContentLoaded', () => {
    // ইনপুট ফিল্ডগুলো সিলেক্ট করা
    const goldInput = document.getElementById('gold');
    const silverInput = document.getElementById('silver');
    const cashInput = document.getElementById('cash');
    const businessInput = document.getElementById('business');
    const debtInput = document.getElementById('debt');
    const resultDisplay = document.getElementById('zakat-result');

    // প্রতিটি ইনপুটে ইভেন্ট লিসেনার যুক্ত করা যেন টাইপ করার সাথে সাথে কাজ করে
    const inputs = [goldInput, silverInput, cashInput, businessInput, debtInput];
    
    inputs.forEach(input => {
        if(input) {
            input.addEventListener('input', calculateZakat);
        }
    });

    function calculateZakat() {
        // ভ্যালুগুলো নেওয়া এবং সংখ্যায় রূপান্তর করা (খালি থাকলে ০)
        const gold = parseFloat(goldInput.value) || 0;
        const silver = parseFloat(silverInput.value) || 0;
        const cash = parseFloat(cashInput.value) || 0;
        const business = parseFloat(businessInput.value) || 0;
        const debt = parseFloat(debtInput.value) || 0;

        // মোট সম্পদ হিসাব (সম্পদ - ঋণ)
        const totalWealth = (gold + silver + cash + business) - debt;

        // যাকাতযোগ্য সম্পদ হলে ২.৫% হারে হিসাব (৳ ১ এর নিচে হলে ০ দেখাবে)
        const zakatAmount = totalWealth > 0 ? (totalWealth * 0.025) : 0;

        // রেজাল্ট ডিসপ্লে আপডেট করা (বাঙালি কারেন্সি ফরম্যাটে)
        if (resultDisplay) {
            resultDisplay.innerText = formatCurrency(zakatAmount);
        }
    }

    // কারেন্সি ফরম্যাট করার ফাংশন (যেমন: ৳ ১,২৫০.৫০)
    function formatCurrency(amount) {
        return "৳ " + amount.toLocaleString('bn-BD', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }
});