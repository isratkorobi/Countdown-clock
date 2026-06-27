// ১. আজকের তারিখ সেট করার ফাংশন
function updateTodayDate() {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById("current-date").innerText = today.toLocaleDateString('en-US', options);
}
updateTodayDate();

// ২. টার্গেট ডেট: ৬ আগস্ট, ২০২৬ (রাত ১২:০০ টা)
const targetDate = new Date("Aug 06, 2026 00:00:00").getTime();

// ৩. টাইমার লজিক (প্রতি ১ সেকেন্ড পর পর আপডেট হবে)
const timer = setInterval(function () {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // সময় শেষ হয়ে গেলে যা দেখাবে
    if (distance < 0) {
        clearInterval(timer);
        document.getElementById("countdown-display").innerHTML = '<div class="success-message">Best of Luck for your Exam!</div>';
        return;
    }

    // দিন, ঘণ্টা, মিনিট এবং সেকেন্ডের হিসাব সম্পূর্ণ করা হলো
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // হিসাব করা সময়গুলোকে HTML-এ পাঠানো হচ্ছে
    // সময় যদি ১০ এর কম হয়, তবে তার আগে একটি '0' যুক্ত করার ব্যবস্থা করা হয়েছে (যেমন: 09, 08)
    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

}, 1000); // 1000 মিলিসেকেন্ড = ১ সেকেন্ড