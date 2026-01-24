# 🧳 CareerBoard

CareerBoard is a small job board application built with React and TypeScript.  
It allows users to search, filter, bookmark, and track job applications in a clean and responsive UI.


## 🚀 Live Demo
[Live Demo](https://home-5019466873.app-ionos.space/)

## 📌 Features
- 🔍 Job search by title and location
- 🧩 Advanced filters (job type, experience, etc.)
- ⭐ Bookmark jobs
- 📄 Mark jobs as applied
- 📝 Add notes per job
- 📊 Analytics overview (bookmarks, applications, notes)
- 📚 Search history tracking
- 💾 LocalStorage persistence
- 📱 Fully responsive (mobile & desktop)
- 📄 Client-side pagination

## 🛠 Tech Stack
- **TypeScript**
- **React**
- **Zustand** – global state management
- **TanStack Query** – data fetching & caching
- **Tailwind CSS** – utility-first styling
- **shadcn/ui** – accessible UI components
- **React Router**
- **LocalStorage** – persistence layer


## 📚 What I Learned
- Structuring larger React components and pages
- Separating business logic into reusable hooks
- Managing complex UI state with Zustand
- Working with TanStack Query (loading, error, caching)
- Designing reusable utility functions
- Thinking in data flows instead of isolated components
- Working with **optional and composable filters**  
- Building and using lookup objects / UI maps to avoid conditionals and keep UI logic declarative
- Understanding different ways data can be “controlled”:
    - by user interaction (UI state)
    - by derived business rules (computed data)

## Screenshots

### Desktop

![Search](./screenshots/careerboard-desktop-search.png)
![Details](./screenshots/careerboard-desktop-details.png)
![Analytics](./screenshots/careerboard-desktop-analytics.png)

### Mobile

![Mobile Screenshot](./screenshots/careerboard-mobile.png)


## 📝 Note
This project uses a **mocked job data source** to simulate real-world API behavior.  
The focus is on frontend architecture, state handling, and UI behavior rather than backend integration.
