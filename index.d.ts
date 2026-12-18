import { HallId } from "./constants/halls";

declare global {
  type Hall = {
    rows: number;
    columns: number;
    removed: string[];
    vipRows: string[];
    aislesAfter: number[];
  };

  type Movie = {
    backdrop_path: string;
    genre_ids: number[];
    hall: HallId;
    time: string;
    id: number;
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date: string;
    title: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
  };

type CastMember = {
  name: string;
};

type VideoKey = {
  key: string;
  site: string;
  type: string;
}

  type MovieDetail = {
    credits: {
      cast: CastMember[]
    };
    runtime: number;
    video: boolean;
    videos: {
      results: VideoKey[]
  };
}
}

