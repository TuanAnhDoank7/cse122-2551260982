(function () {
    const hourTensEl = document.getElementById("hour-tens");
    const hourOnesEl = document.getElementById("hour-ones");
    const minTensEl = document.getElementById("min-tens");
    const minOnesEl = document.getElementById("min-ones");
    const secTensEl = document.getElementById("sec-tens");
    const secOnesEl = document.getElementById("sec-ones");
    const clockSrTimeEl = document.getElementById("clock-sr-time");
    const greetingEl = document.getElementById("greeting-text");

    function setDigitImage(imgEl, digit) {
        const src = `images/0${digit}.gif`;
        if (imgEl.getAttribute("src") !== src) {
            imgEl.setAttribute("src", src);
        }
    }

    function getGreetingByHour(hour) {
        if (hour < 12) {
            return "Chào buổi sáng!";
        }
        if (hour <= 17) {
            return "Chào buổi chiều!";
        }
        return "Chào buổi tối!";
    }

    function padTwo(value) {
        return String(value).padStart(2, "0");
    }

    let lastAnnouncedMinute = -1;

    function updateClock() {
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
        greetingEl.textContent = getGreetingByHour(hours);
    }

    function startClock() {
        updateClock();
        const msUntilNextSecond = 1000 - new Date().getMilliseconds();
        setTimeout(() => {
            updateClock();
            setInterval(updateClock, 1000);
        }, msUntilNextSecond);
    }

    startClock();
})();
