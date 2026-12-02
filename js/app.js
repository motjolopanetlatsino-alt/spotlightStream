
"use strict";

/* ==========================================
   STREAMFLIX
   Created by Spotlight (Khanare)
========================================== */

/* ==========================================
   WHATSAPP CONFIGURATION
========================================== */

const WHATSAPP_NUMBER = "26658174686";

const WHATSAPP_MESSAGE =
    "Hello StreamFlix! I would like to enquire about your entertainment platform.";

function getWhatsAppLink(message = WHATSAPP_MESSAGE) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function connectWhatsApp() {

    const floatingButton = document.getElementById("whatsappButton");
    const footerButton = document.getElementById("footerWhatsApp");

    if (floatingButton) {
        floatingButton.href = getWhatsAppLink();
        floatingButton.target = "_blank";
        floatingButton.rel = "noopener noreferrer";
    }

    if (footerButton) {
        footerButton.href = getWhatsAppLink();
        footerButton.target = "_blank";
        footerButton.rel = "noopener noreferrer";
    }

}


/* ==========================================
   MOVIE CATALOGUE
========================================== */

const titles = [

    {
        id: 1,
        title: "The Warrior",
        genre: "Action · Adventure",
        category: "Movies",
        year: 2026,
        desc: "A lone warrior walks into a new dawn to face an impossible destiny.",
        poster: "assets/posters/warrior.jpg",
        preview: "assets/previews/warrior.mp4"
    },

    {
        id: 2,
        title: "Beyond Earth",
        genre: "Sci-Fi · Adventure",
        category: "Movies",
        year: 2026,
        desc: "An explorer discovers a strange signal beyond the edge of our world.",
        poster: "assets/posters/beyond-earth.jpg",
        preview: "assets/previews/beyond-earth.mp4"
    },

    {
        id: 3,
        title: "City Secrets",
        genre: "Thriller · Drama",
        category: "Movies",
        year: 2025,
        desc: "A city detective finds a secret that changes everything.",
        poster: "assets/posters/city-secrets.jpg",
        preview: "assets/previews/city-secrets.mp4"
    },

    {
        id: 4,
        title: "Ocean Depths",
        genre: "Documentary · Nature",
        category: "Movies",
        year: 2025,
        desc: "A breathtaking journey into the blue wilderness of our oceans.",
        poster: "assets/posters/ocean-depths.jpg",
        preview: "assets/previews/ocean-depths.mp4"
    },

    {
        id: 5,
        title: "Love Again",
        genre: "Romance · Drama",
        category: "Movies",
        year: 2025,
        desc: "Two hearts meet at the perfect moment for an unexpected second chance.",
        poster: "assets/posters/love-again.jpg",
        preview: "assets/previews/love-again.mp4"
    },

    {
        id: 6,
        title: "The Clown",
        genre: "Mystery · Thriller",
        category: "Movies",
        year: 2026,
        desc: "The lights of an old carnival reveal a chilling mystery.",
        poster: "assets/posters/the-clown.jpg",
        preview: "assets/previews/the-clown.mp4"
    },

    {
        id: 7,
        title: "Desert Chase",
        genre: "Action · Adventure",
        category: "Movies",
        year: 2025,
        desc: "A high-speed journey through a sun-scorched wilderness.",
        poster: "assets/posters/desert-chase.jpg",
        preview: "assets/previews/desert-chase.mp4"
    },

    {
        id: 8,
        title: "The Kingdom",
        genre: "Fantasy · Adventure",
        category: "Movies",
        year: 2026,
        desc: "A lost kingdom, a rising hero and a legend reborn.",
        poster: "assets/posters/the-kingdom.jpg",
        preview: "assets/previews/the-kingdom.mp4"
    },

    {
        id: 9,
        title: "Wild Planet",
        genre: "Nature · Documentary",
        category: "TV Shows",
        year: 2026,
        desc: "Explore extraordinary wildlife and the world's wild places.",
        poster: "assets/posters/series-wild.jpg",
        preview: "assets/previews/wild-planet.mp4"
    },

    {
        id: 10,
        title: "Laugh Tonight",
        genre: "Comedy",
        category: "TV Shows",
        year: 2025,
        desc: "A fresh comedy series about friends, family and everyday chaos.",
        poster: "assets/posters/series-laugh.jpg",
        preview: "assets/previews/laugh-tonight.mp4"
    },

    {
        id: 11,
        title: "Arena",
        genre: "Sports · Documentary",
        category: "TV Shows",
        year: 2026,
        desc: "The stories, moments and rivalries that define the game.",
        poster: "assets/posters/series-arena.jpg",
        preview: "assets/previews/arena.mp4"
    },

    {
        id: 12,
        title: "Little Stars",
        genre: "Kids · Family",
        category: "TV Shows",
        year: 2025,
        desc: "An imaginative journey of friendship, courage and fun.",
        poster: "assets/posters/series-stars.jpg",
        preview: "assets/previews/little-stars.mp4"
    }

];


/* ==========================================
   FEATURED SLIDES
========================================== */

const featured = [

    {
        title: "The Last Expedition",
        genre: "ACTION · ADVENTURE · DRAMA",
        desc: "A team's final mission to uncover a lost world beyond the mountains.",
        image: "assets/hero.jpg",
        poster: "assets/posters/warrior.jpg",
        preview: "assets/previews/warrior.mp4"
    },

    {
        title: "Beyond Earth",
        genre: "SCI-FI · ADVENTURE",
        desc: "An explorer discovers a strange signal beyond the edge of our world.",
        image: "assets/posters/beyond-earth.jpg",
        poster: "assets/posters/beyond-earth.jpg",
        preview: "assets/previews/beyond-earth.mp4"
    },

    {
        title: "Ocean Depths",
        genre: "DOCUMENTARY · NATURE",
        desc: "A breathtaking journey into the blue wilderness of our oceans.",
        image: "assets/posters/ocean-depths.jpg",
        poster: "assets/posters/ocean-depths.jpg",
        preview: "assets/previews/ocean-depths.mp4"
    },

    {
        title: "The Kingdom",
        genre: "FANTASY · ADVENTURE",
        desc: "A lost kingdom, a rising hero and a legend reborn.",
        image: "assets/posters/the-kingdom.jpg",
        poster: "assets/posters/the-kingdom.jpg",
        preview: "assets/previews/the-kingdom.mp4"
    }

];


/* ==========================================
   APPLICATION STATE
========================================== */

let mylist = JSON.parse(
    localStorage.getItem("streamflixMyList") || "[]"
);

let current = featured[0];

let detail = null;

let showAll = {};

let activeCategory = "All";


/* ==========================================
   POSTER CARDS
========================================== */

function card(t) {

    return `
        <article
            class="poster"
            tabindex="0"
            data-id="${t.id}"
            aria-label="${t.title}">

            <img
                loading="lazy"
                src="${t.poster}"
                alt="${t.title} poster"
                onerror="this.style.display='none'">

            <span class="badge">${t.year}</span>

            <div class="poster-title">
                ${t.title}
            </div>

            <button
                class="play-circle"
                data-play="${t.id}"
                aria-label="Play preview for ${t.title}">

                <i class="fa-solid fa-play"></i>

            </button>

        </article>
    `;

}


/* ==========================================
   RENDER POSTER SHELVES
========================================== */

function render(id, arr, key) {

    const container = document.getElementById(id);

    if (!container) return;

    const items = showAll[key]
        ? arr
        : arr.slice(0, 4);

    if (!items.length) {

        container.innerHTML = `
            <div class="no-results">
                No titles found in this section.
            </div>
        `;

        return;

    }

    container.innerHTML = items.map(card).join("");

}


/* ==========================================
   MY LIST
========================================== */

function renderMyList() {

    const container = document.getElementById("myListGrid");

    if (!container) return;

    const savedTitles = titles.filter(t =>
        mylist.includes(t.id)
    );

    if (!savedTitles.length) {

        container.innerHTML = `
            <div class="no-results">
                Your list is empty.
                Add movies and shows to watch later.
            </div>
        `;

        return;

    }

    container.innerHTML = savedTitles.map(card).join("");

}


/* ==========================================
   POPULATE WEBSITE
========================================== */

function populate() {

    render(
        "trendingGrid",
        titles.slice(0, 4),
        "trending"
    );

    render(
        "popularGrid",
        titles.filter(t => t.category === "Movies"),
        "popular"
    );

    render(
        "seriesGrid",
        titles.filter(t => t.category === "TV Shows"),
        "series"
    );

    renderMyList();

}


/* ==========================================
   FEATURED SLIDER
========================================== */

function setFeatured(index) {

    current = featured[index];

    const art = document.querySelector(".hero-art");

    if (art) {

        art.style.backgroundImage =
            `url('${current.image}')`;

    }

    const titleElement =
        document.getElementById("heroTitle");

    if (titleElement) {

        titleElement.innerHTML =
            current.title === "The Last Expedition"
                ? "The Last<br>Expedition"
                : current.title;

    }

    document.getElementById("heroKicker").textContent =
        current.genre;

    document.getElementById("heroDescription").textContent =
        current.desc;

    document.querySelectorAll("#dots button").forEach(
        (button, i) => {

            button.classList.toggle(
                "active",
                i === index
            );

        }
    );

}


/* ==========================================
   VIDEO PLAYER
========================================== */

function playTitle(t) {

    const modal =
        document.getElementById("playerModal");

    const video =
        document.getElementById("videoPlayer");

    const note =
        document.querySelector(".player-note");

    document.getElementById("playerTitle").textContent =
        t.title + " — Preview";

    video.onerror = function () {

        note.textContent =
            "Preview failed to load. Check that the video file exists in assets/previews.";

    };

    note.textContent =
        "Preview video. Full movies require licensed streaming content.";

    video.src = t.preview;

    video.poster = t.poster;

    modal.classList.add("open");

    modal.setAttribute("aria-hidden", "false");

    video.load();

    const promise = video.play();

    if (promise && promise.catch) {

        promise.catch(function () {

            note.textContent =
                "Preview is ready. Press Play on the video controls to start.";

        });

    }

}


function playFeatured(f = current) {

    playTitle({

        title: f.title,

        preview: f.preview,

        poster: f.poster

    });

}


/* ==========================================
   CLOSE VIDEO PLAYER
========================================== */

function stopPlayer() {

    const modal =
        document.getElementById("playerModal");

    const video =
        document.getElementById("videoPlayer");

    video.pause();

    video.removeAttribute("src");

    video.load();

    modal.classList.remove("open");

    modal.setAttribute("aria-hidden", "true");

}


/* ==========================================
   DETAILS MODAL
========================================== */

function openDetails(t) {

    detail = t;

    document.getElementById("detailImg").src =
        t.poster;

    document.getElementById("detailImg").alt =
        t.title + " poster";

    document.getElementById("detailGenre").textContent =
        `${t.year} · ${t.category} · ${t.genre}`;

    document.getElementById("detailTitle").textContent =
        t.title;

    document.getElementById("detailDesc").textContent =
        t.desc;

    const add =
        document.getElementById("detailAdd");

    add.innerHTML = mylist.includes(t.id)
        ? '<i class="fa-solid fa-check"></i> In My List'
        : '<i class="fa-solid fa-plus"></i> My List';

    document.getElementById("detailModal").classList.add("open");

    document.getElementById("detailModal").setAttribute(
        "aria-hidden",
        "false"
    );

}


function closeDetails() {

    const modal =
        document.getElementById("detailModal");

    modal.classList.remove("open");

    modal.setAttribute("aria-hidden", "true");

}


/* ==========================================
   SEARCH
========================================== */

function searchCatalog(q) {

    q = q.toLowerCase().trim();

    if (!q) {

        populate();

        document.querySelector("#trending h2").textContent =
            "Trending Now";

        return;

    }

    const found = titles.filter(t => {

        const content =
            `${t.title} ${t.genre} ${t.category} ${t.desc}`;

        return content.toLowerCase().includes(q);

    });

    render(
        "trendingGrid",
        found,
        "search"
    );

    document.querySelector("#trending h2").textContent =
        `Search Results (${found.length})`;

    document.getElementById("trending").scrollIntoView({
        behavior: "smooth"
    });

}


/* ==========================================
   FEATURED DOTS
========================================== */

const dotsContainer =
    document.getElementById("dots");

dotsContainer.innerHTML = featured.map(
    (f, i) => `
        <button
            aria-label="Slide ${i + 1}"
            class="${i === 0 ? "active" : ""}">
        </button>
    `
).join("");

document.querySelectorAll("#dots button").forEach(
    (button, i) => {

        button.addEventListener("click", function () {

            setFeatured(i);

        });

    }
);


/* ==========================================
   HERO BUTTONS
========================================== */

document.getElementById("heroPlay").onclick =
    () => playFeatured();

document.getElementById("heroInfo").onclick =
    () => openDetails({

        title: current.title,

        genre: current.genre,

        category: "Featured",

        year: 2026,

        desc: current.desc,

        poster: current.poster,

        preview: current.preview

    });

document.getElementById("promoPlay").onclick =
    () => playFeatured();


/* ==========================================
   WEBSITE CLICK HANDLERS
========================================== */

document.addEventListener("click", function (e) {


    /* PLAY MOVIE */

    const playButton =
        e.target.closest("[data-play]");

    if (playButton) {

        e.stopPropagation();

        const title = titles.find(
            x => x.id === Number(playButton.dataset.play)
        );

        if (title) playTitle(title);

        return;

    }


    /* POSTER DETAILS */

    const poster =
        e.target.closest(".poster");

    if (poster) {

        const t = titles.find(
            x => x.id === Number(poster.dataset.id)
        );

        if (t) openDetails(t);

    }


    /* CATEGORY FILTER */

    const cat =
        e.target.closest(".category");

    if (cat) {

        document.querySelectorAll(".category").forEach(
            x => x.classList.remove("active")
        );

        cat.classList.add("active");

        const c = cat.dataset.cat;

        activeCategory = c;

        let list;

        if (c === "Movies") {

            list = titles.filter(
                x => x.category === "Movies"
            );

        } else if (c === "TV Shows") {

            list = titles.filter(
                x => x.category === "TV Shows"
            );

        } else {

            list = titles.filter(
                x =>
                    x.genre.toLowerCase().includes(c.toLowerCase()) ||
                    x.category === c
            );

        }

        render(
            "trendingGrid",
            list,
            "category"
        );

        document.querySelector("#trending h2").textContent =
            `${c} Picks`;

        document.getElementById("trending").scrollIntoView({
            behavior: "smooth"
        });

    }


    /* VIEW ALL */

    const viewButton =
        e.target.closest(".viewall");

    if (viewButton) {

        const key = viewButton.dataset.shelf;

        showAll[key] = !showAll[key];

        viewButton.innerHTML = showAll[key]
            ? 'Show Less <i class="fa-solid fa-arrow-up"></i>'
            : 'View All <i class="fa-solid fa-arrow-right"></i>';

        populate();

    }

});


/* ==========================================
   POSTER KEYBOARD ACCESS
========================================== */

document.addEventListener("keydown", function (e) {

    const poster =
        e.target.closest(".poster");

    if (
        poster &&
        (e.key === "Enter" || e.key === " ")
    ) {

        e.preventDefault();

        const t = titles.find(
            x => x.id === Number(poster.dataset.id)
        );

        if (t) openDetails(t);

    }

});


/* ==========================================
   SEARCH CONTROLS
========================================== */

document.getElementById("searchToggle").onclick =
    () => document.getElementById("searchBar").classList.toggle("open");

document.getElementById("searchClose").onclick =
    () => document.getElementById("searchBar").classList.remove("open");

document.getElementById("searchInput").addEventListener(
    "keydown",
    function (e) {

        if (e.key === "Enter") {

            searchCatalog(e.target.value);

        }

    }
);


/* ==========================================
   MY LIST BUTTON
========================================== */

document.getElementById("detailPlay").onclick =
    () => {

        if (detail) playTitle(detail);

    };


document.getElementById("detailAdd").onclick =
    function () {

        if (!detail) return;

        if (!mylist.includes(detail.id)) {

            mylist.push(detail.id);

        } else {

            mylist = mylist.filter(
                id => id !== detail.id
            );

        }

        localStorage.setItem(
            "streamflixMyList",
            JSON.stringify(mylist)
        );

        renderMyList();

        this.innerHTML = mylist.includes(detail.id)
            ? '<i class="fa-solid fa-check"></i> In My List'
            : '<i class="fa-solid fa-plus"></i> My List';

    };


/* ==========================================
   MODAL CONTROLS
========================================== */

document.getElementById("detailClose").onclick =
    closeDetails;

document.getElementById("playerClose").onclick =
    stopPlayer;


document.getElementById("playerModal").addEventListener(
    "click",
    function (e) {

        if (e.target.id === "playerModal") {

            stopPlayer();

        }

    }
);


document.getElementById("detailModal").addEventListener(
    "click",
    function (e) {

        if (e.target.id === "detailModal") {

            closeDetails();

        }

    }
);


/* ==========================================
   ESCAPE KEY
========================================== */

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        stopPlayer();

        closeDetails();

    }

});


/* ==========================================
   FOOTER YEAR
========================================== */

const yearElement =
    document.getElementById("year");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


/* ==========================================
   INITIALIZE STREAMFLIX
========================================== */

connectWhatsApp();

setFeatured(0);

populate();

console.log("StreamFlix initialized successfully.");
console.log("WhatsApp support connected: +266 58174686");
