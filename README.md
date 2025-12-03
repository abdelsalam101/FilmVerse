# 🎬 FilmVerse

FilmVerse is a cinematic movie and TV discovery web app built with React, Vite, Tailwind CSS, and The Movie Database (TMDB) API. Browse trending titles, filter by movies or series, search the catalog, and dive into rich detail pages powered by real-time data.

---

## ✨ Features

- 🎥 **Movies & 📺 TV series** browsing with dedicated filters
- 🔍 **Search** across movies and TV shows with debuggable API layer
- 🧭 **Cinematic UI** with hover overlays, gradients, and responsive grid layout
- 📄 **Rich details pages** for movies and TV:
  - Title, year, runtime / seasons
  - Overview, tagline, genres, status
  - Ratings, vote count, popularity
  - Cast, crew, production, revenue/budget (when available)
- 📑 **Pagination** with next/previous navigation and page indicators
- 🧱 **Component-based architecture** (Navbar, SearchBar, MovieCard, MovieGrid, Pagination, Detail view)
- 🌗 **Themed design** matching a dark, movie-theatre aesthetic
- 🌐 **Client-side routing** between home and detail pages

This project follows React’s recommended patterns for rendering lists and using keys when mapping collections into components.[file:1]

---

## 🛠 Tech Stack

- **Frontend:** React (Vite)
- **Styling:** Tailwind CSS
- **Routing:** React Router
- **HTTP Client:** Axios
- **API:** [TMDB API v3](https://developer.themoviedb.org/)

---

## 📂 Project Structure

```
filmverse/
├─ public/
├─ src/
│ ├─ components/
│ │ ├─ Navbar.jsx # Top nav with FilmVerse brand, search, filters
│ │ ├─ SearchBar.jsx # Search input
│ │ ├─ MovieCard.jsx # Poster card with hover details
│ │ ├─ MovieGrid.jsx # Responsive grid of MovieCard components
│ │ ├─ Pagination.jsx # Themed pagination controls
│ ├─ pages/
│ │ ├─ Home.jsx # Landing page with search, filters, grid, pagination
│ │ ├─ MovieDetails.jsx # Details page for movies & TV (shared layout)
│ ├─ services/
│ │ ├─ api.js # Axios instance + TMDB API helpers
│ ├─ App.jsx # Routes and global layout
│ ├─ main.jsx # React entry point
│ ├─ index.css # Tailwind base + global theme overrides
├─ .env # TMDB API key (not committed)
├─ .gitignore
├─ index.html
├─ package.json
├─ vite.config.js
└─ README.md
```

## 🌐 Live Demo

Check out the app online: [FilmVerse](https://film-verse-three.vercel.app/) 🚀

## Built by **AbdElSalam (Nerd Aflam)**  
## YouTube: **[Nerd Aflam](https://www.youtube.com/@NerdAflam)** – talking about movies, storytelling, and cinema.
