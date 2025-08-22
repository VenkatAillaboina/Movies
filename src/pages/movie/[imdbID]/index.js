import styles from "@/styles/MovieDetails.module.css";

const MovieDetails = ({ movie }) => (
  <div className={styles.eachMovieDetailContainer}>
    <div className={styles.eachMovieDetailCard}>
      <img
        src={movie.Poster}
        alt={movie.Title}
        width={300}
        height={450}
      />
      <div className={styles.eachMovieDetailDetails}>
        <h1>{movie.Title}</h1>
        <p><b>Year:</b> {movie.Year}</p>
        <p><b>Genre:</b> {movie.Genre}</p>
        <p><b>Director:</b> {movie.Director}</p>
        <p><b>Actors:</b> {movie.Actors}</p>
        <p><b>IMDB Rating:</b> ⭐ {movie.imdbRating}</p>
        <p><b>Plot:</b> {movie.Plot}</p>
      </div>
    </div>
  </div>
);

export default MovieDetails;

export async function getServerSideProps(context) {
  const { params } = context;
  const { imdbID } = params;

  const res = await fetch(
    `https://www.omdbapi.com/?apikey=aa721338&i=${imdbID}`
  );
  const movie = await res.json();

  return {
    props: { movie },
  };
}
