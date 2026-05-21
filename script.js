// Image Array - EXACTLY as requested
const imageList = [
    "images/1.jpg", "images/2.jpg", "images/3.jpg", "images/4.jpg",
    "images/5.jpg", "images/6.jpg", "images/7.jpg", "images/8.jpg",
    "images/9.jpg", "images/10.jpg", "images/11.jpg", "images/12.jpg",
    "images/13.jpg", "images/14.jpg", "images/15.jpg", "images/16.jpg",
    "images/17.jpg", "images/18.jpg", "images/19.jpg", "images/20.jpg",
    "images/21.jpg", "images/22.jpg", "images/23.jpg", "images/24.jpg"
];

// 1. Password Verification
function checkPassword() {
    const input = document.getElementById('pass-input').value;
    const error = document.getElementById('error-msg');
    
    if (input === 'chiku') {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('main-content').classList.remove('hidden');
        startSlider();
        initHearts();
    } else {
        error.classList.remove('hidden');
        setTimeout(() => error.classList.add('hidden'), 2000);
    }
}

// 2. Automatic Image Slider
let slideIndex = 0;
function startSlider() {
    const sliderImg = document.getElementById('auto-slider');
    
    // Set initial image
    sliderImg.src = imageList[0];

    setInterval(() => {
        slideIndex++;
        if (slideIndex >= imageList.length) slideIndex = 0;
        
        sliderImg.style.opacity = '0'; // Fade effect
        setTimeout(() => {
            sliderImg.src = imageList[slideIndex];
            sliderImg.style.opacity = '1';
        }, 500);
    }, 3000);
}

// 3. Masonry Gallery Logic
const imageUpload = document.getElementById('image-upload');
const gallery = document.getElementById('masonry-gallery');

// Function to add image to masonry grid
function addToGallery(src) {
    const div = document.createElement('div');
    div.className = 'masonry-item';
    const img = document.createElement('img');
    img.src = src;
    div.appendChild(img);
    gallery.appendChild(div);
}

// Handle multiple image uploads
imageUpload.addEventListener('change', function() {
    const files = Array.from(this.files);
    files.forEach(file => {
        const reader = new FileReader();
        reader.onload = function(e) {
            addToGallery(e.target.result);
        };
        reader.readAsDataURL(file);
    });
});

// 4. Music Player Logic
const musicUpload = document.getElementById('music-upload');
const audioPlayer = document.getElementById('main-audio');
const trackLabel = document.getElementById('track-name');

musicUpload.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const url = URL.createObjectURL(file);
        audioPlayer.src = url;
        trackLabel.innerText = `🎵 Now Playing: ${file.name}`;
        audioPlayer.play();
    }
});

// 5. Floating Hearts Animation
function initHearts() {
    const container = document.getElementById('hearts-container');
    const hearts = ['💜', '💖', '✨', '🌸'];

    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        container.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => heart.remove(), 6000);
    }, 400);
}

// Ensure the first load of images from the array appears in gallery too
// Uncomment if you want the array images to pre-populate the masonry wall
/*
imageList.forEach(img => addToGallery(img));
*/