export const TMDB_CONFIG = {
    BASE_URL: "https://api.themoviedb.org/3",
    API_KEY: process.env.EXPO_PUBLIC_TMDB_API_KEY,
    headers : {
        accept: "application/json",
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_TMDB_API_KEY}`,
    }
}

export const fetchMovies = async ({ query } : { query: any }) => {
    const endpoint = query
        ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    const response = (await fetch(endpoint, {
        method: 'GET',
        headers : TMDB_CONFIG.headers,
    })) as any;

    if (!response.ok) {
        throw new Error('Failed to fetch movies:', response.statusText);
    }

    const data = await response.json();

    return data.results;
}

export const fetchMovieDetails = async (movieId: string): Promise<MovieDetails> => {
    try {
        if (!movieId) {
            throw new Error("Missing movieId");
        }

        const response = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${encodeURIComponent(movieId)}`, {
            method: 'GET',
            headers : TMDB_CONFIG.headers,
        });

        if(!response.ok) throw new Error(`Failed to fetch movie details (${response.status})`);

        const data = await response.json();

        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

/*
const url = 'https://api.themoviedb.org/3/keyword/keyword_id/movies';
const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZmI5MmQ4NzEyNWM1YjUzYmRhYzZmNWRjYTZkMTUyZCIsIm5iZiI6MTc3NDQxMDc2Ni45LCJzdWIiOiI2OWMzNWMwZTY5YjVkNWJkZGM2YWMxOTIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.BAaf_7afgDY7j4fiJizFjk6c4UpZcULvxcKN_POT_mY'
    }
};

fetch(url, options)
    .then(res => res.json())
    .then(json => console.log(json))
    .catch(err => console.error(err));*/
