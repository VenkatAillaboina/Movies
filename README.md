# Movie Explorer: A Next.js Project

This project, "Movie Explorer," was built as a demonstration of my ability to quickly learn and adapt to new technologies, specifically Next.js. As a developer with a background in React, this project was an opportunity to dive into the Next.js framework and explore its powerful features for building server-rendered applications.

## My Learning Journey

This project was assigned to me by my interviewer to assess my adaptability and learning speed, as their company uses Next.js for its projects. With no prior experience in Next.js, I took on the challenge by:

* **Watching tutorials** to understand the fundamental concepts of Next.js.
* **Adapting my existing React knowledge** to the Next.js ecosystem.
* **Using AI tools like ChatGPT** to debug issues and accelerate my learning process.

This project is not just a demonstration of my coding skills but also a testament to my commitment to continuous learning and my ability to deliver results in a new and unfamiliar environment.

## Features

* **Movie Listings**: The home page displays a list of "Mission: Impossible" movies by default, fetched at build time using `getStaticProps`.
* **Dynamic Search**: Users can search for movies in real-time. The list updates dynamically as the user types in the search bar.
* **Detailed Movie Pages**: Clicking on a movie poster navigates to a dedicated page with detailed information about that movie, including the plot, actors, and IMDb rating. This is achieved using dynamic routing and server-side rendering with `getServerSideProps`.
* **Responsive Design**: The application is fully responsive and provides an optimal viewing experience on devices of all sizes.
* **Custom 404 Page**: A user-friendly 404 page is implemented to handle invalid URLs gracefully.

## Technical Stack

* **Next.js**: A React framework for building server-rendered applications.
* **React**: A JavaScript library for building user interfaces.
* **CSS Modules**: For locally scoped CSS and to avoid style conflicts.
* **OMDB API**: Used for fetching movie data.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
