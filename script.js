import { artists, playlists, podcasts, albums, dashboardItems, recentlyPlayed, newReleases } from "./artists.js";

const searchIcon = document.getElementById('searchIcon');
const searchInput = document.getElementById('searchInput');
const searchContainer = document.getElementById('searchContainer');

searchIcon.addEventListener('click', () => {
  searchInput.classList.add('show');
});

document.addEventListener('click', (e) => {
  if (!searchContainer.contains(e.target)) {
    searchInput.classList.remove('show');
  }
});

//Sidebar
const container = document.querySelector('.js-artist-list')

const allArtists = [
  ...artists.map(artist => ({...artist, category: 'artists'})),
  ...playlists.map(artist => ({...artist, category: 'playlists'})),
  ...podcasts.map(artist => ({...artist, category: 'podcasts'})),
  ...albums.map(artist => ({...artist, category: 'albums'}))
]

const renderArtists = (artists) => {
  let artistsHTML = ''

  artists.forEach((artist) => {
    const isArtist = artist.category === 'artists';
    const imageClass = isArtist ? 'circle-image' : 'square-image'  

    artistsHTML += `
    <div class="artist-item">
      <img class="${imageClass}" src="${artist.image}" alt="${artist.name}">
      <div>
        <p class="artist-name">${artist.name}</p>
        <p class="artist-type">${artist.type}</p>
      </div>
    </div>
    `
  })
  container.innerHTML = artistsHTML
}

renderArtists(allArtists)

document.querySelectorAll('.options-btn').forEach(button => {
  button.addEventListener('click', () => {
    const type = button.dataset.type;

    if (type === 'all') {
      renderArtists(allArtists);
    } else {
      const filtered = allArtists.filter(artist => artist.category === type);
      renderArtists(filtered)
    }
  })
})

//Dashboard
const dashboardContainer = document.querySelector('.js-grid-container')

dashboardItems.forEach(item => {
  const div = document.createElement('div')
  div.className = 'dashboard'

  div.innerHTML = `
  <img src="${item.image}" alt="${item.title}">
  <span>${item.title}</span>
  `
  dashboardContainer.appendChild(div)
})

const swiperContainer = document.querySelector('.js-recently-played')

recentlyPlayed.forEach(recent => {
  swiperContainer.insertAdjacentHTML('beforeend', `
    <div class="swiper-slide">
      <img src="${recent.image}" alt="${recent.title}" class="album-card" />
      <p><a href="#">${recent.title}</a></p>
    </div>
  `);
}); //Using insertAdjacentHTML() is a method that is used to insert raw HTML into the DOM without replacing existing content while 'beforeend' tells it to insert the HTML just before the closing tag of swiperContainer — appending it

const recentlyPlayedSwiper = new Swiper(".spotify-carousel", {
  slidesPerView: "auto", // Allows dynamic width slides
  spaceBetween: 16, // Adjust spacing as needed
  freeMode: true, // Smooth, non-snapping scroll
  mousewheel: {
    forceToAxis: true,
    sensitivity: 1,
  },
  navigation: {
    nextEl: ".carousel-section:nth-of-type(1) .swiper-button-next",
    prevEl: ".carousel-section:nth-of-type(1) .swiper-button-prev"
  }
});

const newReleaseWrapper = document.querySelector('.js-new-releases');

let newReleaseHTML = '';
newReleases.forEach(release => {
  newReleaseHTML += `
    <div class="swiper-slide">
      <img src="${release.image}" alt="${release.title}" class="album-card" />
      <p><a href="#">${release.title}</a></p>
      <p class="artists">${release.artists}</p>
    </div>
  `;
});
newReleaseWrapper.innerHTML = newReleaseHTML;

const newReleasesSwiper = new Swiper(".spotify-carousel", {
  slidesPerView: "auto", // Allows dynamic width slides
  spaceBetween: 16, // Adjust spacing as needed
  freeMode: true, // Smooth, non-snapping scroll
  mousewheel: {
    forceToAxis: true,
    sensitivity: 1,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  }
});

// Playing Bar
const audio = document.getElementById('audio')
const playBtn = document.querySelector('.play')
const progressBar = document.querySelector('.progress-bar')
const currentTimeEl = document.querySelector('.current-time')
const durationEl = document.querySelector('.duration')
const volumeSlider = document.querySelector('.volume')

let isPlaying = false

//The Play and Pause Button
playBtn.addEventListener('click', () => {
  if (isPlaying) {
    audio.pause()
    playBtn.innerHTML = `<i class="fa-solid fa-circle-play"></i>`
  } else {
    audio.play()
    playBtn.innerHTML = `<i class="fa-solid fa-circle-pause"></i>`
  }
  isPlaying = !isPlaying;
})

//This tracks the progress
audio.addEventListener('timeupdate', () => {
  const current = audio.currentTime;
  const duration = audio.duration
  progressBar.value = (current / duration) * 100
  currentTimeEl.textContent = formatTime(current) //To display it on our design
  durationEl.textContent = formatTime(duration)
})

//This allows the user moves the progress bar
progressBar.addEventListener('input', () => {
  audio.currentTime = (progressBar.value / 100) * audio.duration
})

//This allows the user to adjust the volume slider
volumeSlider.addEventListener('input', () => {
  audio.volume = volumeSlider.value
})

//This formats the time function
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`
}