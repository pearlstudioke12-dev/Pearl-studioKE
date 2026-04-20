export type Project = {
  id: string;
  title: string;
  type: 'audio' | 'video';
  status: 'draft' | 'published';
  createdAt: string;
  thumbnail?: string;
};

export type Beat = {
  id: string;
  title: string;
  producer: string;
  bpm: number;
  tags: string[];
  duration: number;
  price: number;
};

export type BookingSession = {
  id: string;
  type: 'studio' | 'video-shoot';
  duration: number; // in hours
  price: number;
};

export type PortfolioItem = {
  id: string;
  title: string;
  artist: string;
  type: 'music-video' | 'single' | 'album';
  coverUrl: string;
  releaseDate: string;
};
