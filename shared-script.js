// Shared Audio Player Functionality
const audioBtn = document.getElementById('audioBtn');
const birthdayAudio = document.getElementById('birthdayAudio');
let isAudioPlaying = false;

// Save audio state before leaving page
window.addEventListener('beforeunload', function() {
    if (birthdayAudio) {
        localStorage.setItem('audioTime', birthdayAudio.currentTime);
        localStorage.setItem('audioPlaying', birthdayAudio.paused ? 'false' : 'true');
    }
});

// Restore audio state when page loads
function restoreAudioState() {
    if (!birthdayAudio) return;
    
    const savedTime = localStorage.getItem('audioTime');
    const wasPlaying = localStorage.getItem('audioPlaying') === 'true';
    
    if (savedTime) {
        birthdayAudio.currentTime = parseFloat(savedTime);
    }
    
    if (wasPlaying) {
        birthdayAudio.play().catch(error => {
            console.log('Audio play may be blocked:', error);
        });
        audioBtn.classList.add('playing');
        isAudioPlaying = true;
    }
}

audioBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    
    if (isAudioPlaying) {
        birthdayAudio.pause();
        audioBtn.classList.remove('playing');
        isAudioPlaying = false;
    } else {
        birthdayAudio.play().catch(error => {
            console.log('Audio play may be blocked:', error);
        });
        audioBtn.classList.add('playing');
        isAudioPlaying = true;
    }
});

birthdayAudio.addEventListener('ended', function() {
    audioBtn.classList.remove('playing');
    isAudioPlaying = false;
});

// Initialize Particles
function initializeParticles() {
    const particles = document.querySelectorAll('.particle');
    const width = window.innerWidth;
    
    particles.forEach((particle, index) => {
        const randomX = Math.random() * width;
        const randomY = Math.random() * window.innerHeight;
        particle.style.left = randomX + 'px';
        particle.style.top = randomY + 'px';
    });
}

window.addEventListener('load', initializeParticles);
window.addEventListener('resize', initializeParticles);

// Prevent audio context issues
document.addEventListener('DOMContentLoaded', function() {
    birthdayAudio.muted = false;
    birthdayAudio.preload = 'metadata';
    
    // Restore audio playback state from previous page
    restoreAudioState();
});
