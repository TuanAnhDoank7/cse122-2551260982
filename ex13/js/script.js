(() => {
    const hourTensEl = document.getElementById("hour-tens");
    const hourOnesEl = document.getElementById("hour-ones");
    const minTensEl = document.getElementById("min-tens");
    const minOnesEl = document.getElementById("min-ones");
    const secTensEl = document.getElementById("sec-tens");
    const secOnesEl = document.getElementById("sec-ones");
    const clockSrTimeEl = document.getElementById("clock-sr-time");
    const greetingEl = document.getElementById("greeting-text");

    const digitImages = [
        hourTensEl,
        hourOnesEl,
        minTensEl,
        minOnesEl,
        secTensEl,
        secOnesEl
    ];

    digitImages.forEach((imgEl) => {
        imgEl.addEventListener("error", () => {
            imgEl.alt = imgEl.dataset.digit || "0";
        });
    });

    const setDigitImage = (imgEl, digit) => {
        const src = `images/0${digit}.gif`;
        imgEl.dataset.digit = String(digit);
        if (!imgEl.src.endsWith(src)) {
            imgEl.src = src;
        }
    };

    const getGreetingByHour = (hour) => {
        if (hour < 12) {
            return "Chào buổi sáng!";
        }
        if (hour <= 17) {
            return "Chào buổi chiều!";
        }
        return "Chào buổi tối!";
    };

    const padTwo = (value) => String(value).padStart(2, "0");

    let lastAnnouncedMinute = -1;

    const updateClock = () => {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        setDigitImage(hourTensEl, Math.floor(hours / 10));
        setDigitImage(hourOnesEl, hours % 10);

        setDigitImage(minTensEl, Math.floor(minutes / 10));
        setDigitImage(minOnesEl, minutes % 10);

        setDigitImage(secTensEl, Math.floor(seconds / 10));
        setDigitImage(secOnesEl, seconds % 10);

        if (minutes !== lastAnnouncedMinute) {
            lastAnnouncedMinute = minutes;
            clockSrTimeEl.textContent = `Bây giờ là ${padTwo(hours)} giờ ${padTwo(minutes)} phút`;
        }

        const nextGreeting = getGreetingByHour(hours);
        if (greetingEl.textContent !== nextGreeting) {
            greetingEl.textContent = nextGreeting;
        }
    };

    const startClock = () => {
        updateClock();
        const msUntilNextSecond = 1000 - new Date().getMilliseconds();
        setTimeout(() => {
            updateClock();
            setInterval(() => updateClock(), 1000);
        }, msUntilNextSecond);
    };

    startClock();
})();
