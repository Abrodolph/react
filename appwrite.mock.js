// Fake local storage for trending movies
let trending = [];

export const updateSearchCount = async (searchTerm, movie) => {
  if (!searchTerm || !movie) return;

  const existing = trending.find(item => item.searchTerm === searchTerm);

  if (existing) {
    existing.count += 1;
  } else {
    trending.push({
      $id: crypto.randomUUID(),
      searchTerm,
      count: 1,
      movie_id: movie.id,
      poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      title: movie.title,
    });
  }

  // Sort by count desc
  trending.sort((a, b) => b.count - a.count);
};

export const getTrendingMovies = async () => {
  return trending.slice(0, 5);
};
