import { useState } from 'react'
import styles from "@/styles/Home.module.css";
import MoviesCard from "../components/MoviesCard"

const Home = ({ movies }) => {

  let [inputValue, changeInputValue] = useState('')

  const onChangeInputValue = (event) => {
    changeInputValue(event.target.value)
  }

  const { Search } = movies
  const filteredMovies = Search.filter(eachMovie => (eachMovie.Title.toLocaleLowerCase().includes(inputValue.toLocaleLowerCase())))

  return (
    <div className={styles.homePageBgContainer}>
      <h1 className={styles.homePageMainHeading}>Movie Explorer</h1>
      <input value={inputValue} type="search" className={styles.searchInput} placeholder='Search Movie Title' onChange={onChangeInputValue} />
      {
        filteredMovies.length > 0 ? (
          <ul className={styles.moviesContainer}>
            {
              filteredMovies.map(eachMovie => (
                <MoviesCard key={eachMovie.imdbID} eachMovieDetails={eachMovie} />
              ))
            }
          </ul>
        ) : (
          <div className={styles.noResultContainer}>
            <img alt="No Result" src="/NoResult.svg" className={styles.noResultImage} />
            <p className={styles.noResultText}>No Result Found</p>
          </div>
        )
      }

    </div>
  )
}

export async function getStaticProps() {
  const response = await fetch('http://www.omdbapi.com/?s=Mission_Impossible&apikey=aa721338')
  const movies = await response.json()
  return {
    props: {
      movies,
    }
  }
}

export default Home