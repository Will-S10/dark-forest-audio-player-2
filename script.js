// Get references to audio elements and buttons
const track1Audio = document.getElementById('track1');
const track2Audio = document.getElementById('track2');
const track1Btn = document.getElementById('track1-btn');
const track2Btn = document.getElementById('track2-btn');
const statusDiv = document.getElementById('status');
const controller = document.getElementById('controller');
const playPauseBtn = document.getElementById('play-pause-btn');
const restartBtn = document.getElementById('restart-btn');

// Track which audio is currently playing
let currentlyPlaying = null;

// Function to update play/pause button text
function updatePlayPauseButton() {
    if (currentlyPlaying && !currentlyPlaying.paused) {
        playPauseBtn.textContent = '⏸️ Pause';
    } else {
        playPauseBtn.textContent = '▶️ Play';
    }
}

// Function to stop all audio
function stopAllAudio() {
    track1Audio.pause();
    track1Audio.currentTime = 0;
    track2Audio.pause();
    track2Audio.currentTime = 0;
    
    // Remove playing class from all buttons
    track1Btn.classList.remove('playing');
    track2Btn.classList.remove('playing');
    
    // Hide controller
    controller.style.display = 'none';
}

// Function to play a specific track
function playTrack(audio, button, trackName) {
    // If the same track is playing, stop it
    if (currentlyPlaying === audio && !audio.paused) {
        stopAllAudio();
        currentlyPlaying = null;
        statusDiv.textContent = 'Click a button to play audio';
        return;
    }
    
    // Stop any currently playing audio
    stopAllAudio();
    
    // Play the selected track
    audio.play().then(() => {
        currentlyPlaying = audio;
        button.classList.add('playing');
        statusDiv.textContent = `Now playing: ${trackName}`;
        controller.style.display = 'block';
        updatePlayPauseButton();
    }).catch((error) => {
        console.error('Error playing audio:', error);
        statusDiv.textContent = 'Error: Could not play audio file';
    });
}

// Event listeners for buttons
track1Btn.addEventListener('click', () => {
    playTrack(track1Audio, track1Btn, 'Track 1');
});

track2Btn.addEventListener('click', () => {
    playTrack(track2Audio, track2Btn, 'Track 2');
});

// Play/Pause button functionality
playPauseBtn.addEventListener('click', () => {
    if (currentlyPlaying) {
        if (currentlyPlaying.paused) {
            currentlyPlaying.play();
            statusDiv.textContent = 'Resumed playback';
        } else {
            currentlyPlaying.pause();
            statusDiv.textContent = 'Paused';
        }
        updatePlayPauseButton();
    }
});

// Restart button functionality
restartBtn.addEventListener('click', () => {
    if (currentlyPlaying) {
        currentlyPlaying.currentTime = 0;
        currentlyPlaying.play();
        statusDiv.textContent = 'Restarted from beginning';
        updatePlayPauseButton();
    }
});

// Event listeners for when audio ends
track1Audio.addEventListener('ended', () => {
    track1Btn.classList.remove('playing');
    currentlyPlaying = null;
    controller.style.display = 'none';
    statusDiv.textContent = 'Track finished. Click a button to play audio';
});

track2Audio.addEventListener('ended', () => {
    track2Btn.classList.remove('playing');
    currentlyPlaying = null;
    controller.style.display = 'none';
    statusDiv.textContent = 'Track finished. Click a button to play audio';
});
