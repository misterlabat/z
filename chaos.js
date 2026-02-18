document.addEventListener('DOMContentLoaded', () => {

    let jumpscareTriggered = false;

    // Fake virus file spam on load
    function downloadFakeVirusFiles() {
        for (let i = 1; i <= 5; i++) {
            const blob = new Blob(
                [`lol gotcha 🤡\nthis ain't a virus... or is it?`],
                { type: 'text/plain' }
            );
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `VIRUS_DELETE_QUICK_${i}.txt`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    }

    downloadFakeVirusFiles();

    function triggerJumpscareBurst() {

        const warningAudio = new Audio('warning.mp3');
        warningAudio.loop = true;
        warningAudio.volume = 1.0;
        warningAudio.play();

        const alarmAudio = new Audio('mixkit-classic-alarm-995.wav');
        alarmAudio.loop = true;
        alarmAudio.volume = 1.0;
        alarmAudio.play();

        const limeLipsAudio = new Audio('lime-lips.mp3');
        limeLipsAudio.loop = true;
        limeLipsAudio.volume = 1.0;
        limeLipsAudio.play();

        function createVideo() {
            const video = document.createElement('video');
            video.src = 'snaptik_7441669924054928672.mp4'; 'snaptik_7598311772453489923_v3'
            video.style.position = 'absolute';
            video.style.left = `${window.innerWidth / 2}px`;
            video.style.top = `${window.innerHeight / 2}px`;
            video.style.transform = 'translate(-50%, -50%)';
            video.style.zIndex = '1';
            video.autoplay = true;
            video.loop = true;
            video.volume = 1.0;

            video.style.width = '20%';
            video.style.height = 'auto';

            document.body.appendChild(video);
			
			// Follow mouse
    document.addEventListener('mousemove', (e) => {
        video.style.left = e.clientX - 75 + 'px';
        video.style.top = e.clientY - 75 + 'px';
    });

            setInterval(() => {
                const scale = Math.random() * 0.5 + 0.5;
                video.style.transform = `translate(-50%, -50%) scale(${scale})`;
            }, 50);
        }

        createVideo();
        setInterval(createVideo, 1);

        function placeImage() {
            const img = document.createElement('img');
            img.src = 'tantum.jpg';
            img.style.position = 'absolute';
            img.style.zIndex = '1';
            img.style.left = `${Math.random() * 100}%`;
            img.style.top = `${Math.random() * 100}%`;

            const randomSize = Math.random() * 200 + 50;
            img.style.width = `${randomSize}px`;
            img.style.height = `${randomSize}px`;

            document.body.appendChild(img);
        }

        setInterval(placeImage, 200);
    }

    function initialTrigger() {
        if (!jumpscareTriggered) {
            jumpscareTriggered = true;
            triggerJumpscareBurst();

            // Infinite tab spam
            setInterval(() => {
                window.open(window.location.href, '_blank');
            }, 100);
        }
    }

    function flashRandomColors() {
        const colors = [
            '#ff0000', '#00ff00', '#0000ff', '#ffff00',
            '#ff00ff', '#00ffff', '#ff8000'
        ];

        setInterval(() => {
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.style.backgroundColor = randomColor;
        }, 50);
    }

    function spamRandomText() {
        const textArray = ['Help!', 'Why?', 'RUN!', 'What is happening?'];
        setInterval(() => {
            const span = document.createElement('span');
            span.innerText = textArray[Math.floor(Math.random() * textArray.length)];
            span.style.position = 'absolute';
            span.style.color = `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`;
            span.style.left = `${Math.random() * window.innerWidth}px`;
            span.style.top = `${Math.random() * window.innerHeight}px`;
            span.style.fontSize = `${Math.random() * 30 + 10}px`;
            span.style.zIndex = '1';
            document.body.appendChild(span);
        }, 100);
    }

    function spamRandomButtons() {
        setInterval(() => {
            const button = document.createElement('button');
            button.innerText = 'Click me!';
            button.style.position = 'absolute';
            button.style.left = `${Math.random() * window.innerWidth}px`;
            button.style.top = `${Math.random() * window.innerHeight}px`;
            button.style.backgroundColor = `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`;
            button.style.zIndex = '1';
            document.body.appendChild(button);
        }, 150);
    }

    function spamRandomEmojis() {
        const emojis = ['😊', '😂', '😱', '😈', '🤯', '💀'];
        setInterval(() => {
            const span = document.createElement('span');
            span.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            span.style.position = 'absolute';
            span.style.fontSize = `${Math.random() * 30 + 10}px`;
            span.style.left = `${Math.random() * window.innerWidth}px`;
            span.style.top = `${Math.random() * window.innerHeight}px`;
            span.style.zIndex = '1';
            document.body.appendChild(span);
        }, 100);
    }

    function spamRandomDivs() {
        setInterval(() => {
            const div = document.createElement('div');
            div.style.position = 'absolute';
            div.style.left = `${Math.random() * window.innerWidth}px`;
            div.style.top = `${Math.random() * window.innerHeight}px`;
            div.style.width = `${Math.random() * 200 + 50}px`;
            div.style.height = `${Math.random() * 200 + 50}px`;
            div.style.backgroundColor = `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`;
            div.style.zIndex = '1';
            document.body.appendChild(div);
        }, 150);
    }

    flashRandomColors();
    spamRandomText();
    spamRandomButtons();
    spamRandomEmojis();
    spamRandomDivs();

   document.getElementById('prankButton').addEventListener('click', () => {

    initialTrigger();

    // REAL TAB BURST (max allowed by browser)
    for (let i = 0; i < 20; i++) {
        window.open(window.location.href, '_blank');
    }

    // FAKE TAB EXPLOSION (visual chaos)
    for (let i = 0; i < 40; i++) {
        const fakeTab = document.createElement('div');
        fakeTab.style.position = 'absolute';
        fakeTab.style.top = `${Math.random() * 90}%`;
        fakeTab.style.left = `${Math.random() * 90}%`;
        fakeTab.style.width = '250px';
        fakeTab.style.height = '120px';
        fakeTab.style.background = 'white';
        fakeTab.style.border = '4px solid black';
        fakeTab.style.boxShadow = '0 0 20px red';
        fakeTab.style.zIndex = '999';
        fakeTab.style.display = 'flex';
        fakeTab.style.alignItems = 'center';
        fakeTab.style.justifyContent = 'center';
        fakeTab.style.fontWeight = 'bold';
        fakeTab.style.color = 'black';
        fakeTab.innerText = "NEW TAB OPENED!";
        document.body.appendChild(fakeTab);
    }

});



});
