export interface OmdbMovie {
  imdbID: string;
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Actors: string;
  Plot: string;
  Poster: string;
  Ratings: { Source: string; Value: string }[];
  imdbRating: string;
  Type: string;
  Response: string;
  totalSeasons?: string;
  Awards: string;
  BoxOffice: string;
  Language: string;
  Country: string;
}

export interface OmdbSearchResult {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

export interface MovieCategory {
  id: string;
  title: string;
  movies: OmdbSearchResult[];
}

export interface WatchlistItem {
  id: string;
  user_id: string;
  profile_id: string;
  imdb_id: string;
  title: string;
  poster: string;
  year: string;
  type: string;
  added_at: string;
}

export interface ContinueItem {
  id: string;
  imdb_id: string;
  title: string;
  poster: string;
  year: string;
  progress: number;
  duration: number;
  watched_at: string;
}