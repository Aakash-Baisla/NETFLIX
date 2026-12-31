import js from "@eslint/js"
import Header from "./Header"
import useNowPlayingMovies from "../hooks/useNowPlayingMovies"

const Browse = ()=>{
   useNowPlayingMovies()
    return (
        <div>
            <Header/>
            {/**
             * 
                Main Container 
                 - Video Background
                 - Video Tittle
                Secondary Container 
                 - Movies List
                 - cards 
             */}
        </div>
    )
}

export default Browse