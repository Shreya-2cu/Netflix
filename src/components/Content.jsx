import React from 'react'
import Row from './Row'
import { movies, movies2 } from './data'
import './Content.css'

const Content = () => {



    return (
        <div>
            <div className="content"></div>
            <Row title='Trending Now' posters={movies} />
            <Row title='Top Picks for You' posters={movies2} />
            <Row title='Most Popular' posters={movies} />
            <Row title='Because you Watched Stranger Things' posters={movies2} />
        </div>
    )
}

export default Content

