import getDuration from "../utils/getduration";

export const musicLibrary = [{
  artist: 'Rapsody',
  artistImage: 'images/image-artist-1.jpeg',
  artistId: '1',
  albums: [{
    albumId: 'album-1',
    albumTitle: "Please Don't Cry",
    coverArt: 'images/image-1.jpeg',
    year: 2024,
    tracks: [{
      title: 'Stand Tall',
      isLiked: true,
      trackId: 'track-1',
      audio: 'media/Stand Tall(MP3_160K).mp3'
    }]
  }]
}, {
  artist: 'J. Cole',
  artistImage: 'images/image-artist-2.jpeg',
  artistId: '2',
  albums: [{
    albumId: 'album-2',
    albumTitle: 'KOD',
    coverArt: 'images/image-2.jpeg',
    year: 2019,
    tracks: [{
      title: 'The Cut Off',
      isLiked: true,
      trackId: 'track-2',
      audio: 'media/The Cut Off(MP3_160K) (1).mp3'
    }, {
      title: '1985',
      isLiked: true,
      trackId: 'track-7',
      audio: 'media/1985 (Intro to _The Fall Off_)(MP3_160K).mp3'
    }, {
      title: 'FRIENDS',
      isLiked: true,
      trackId: 'track-8',
      audio: 'media/FRIENDS(MP3_160K) (1).mp3'
    }]
  }, {
    albumId: 'album-4',
    albumTitle: 'Friday Night Lights',
    coverArt: 'images/image-4.jpeg',
    year: 2019,
    tracks: [{
      title: 'Too Deep for the Intro',
      isLiked: false,
      trackId: 'track-4',
      audio: 'media/Too Deep for the Intro(MP3_160K).mp3'
    }]
  }, {
    albumId: 'album-23',
    albumTitle: "Revenge of the Dreamers II",
    coverArt: 'images/image-8.jpeg',
    year: 2024,
    tracks: [{
      title: 'Caged Bird',
      isLiked: true,
      trackId: 'track-20',
      audio: 'media/Caged Bird(MP3_160K).mp3'
    }]
  }]
}, {
  artist: 'Dear Silas',
  artistImage: 'images/image-artist-3.jpeg',
  artistId: '3',
  albums: [{
    albumId: 'album-3',
    albumTitle: 'SophistiRatchet: RED',
    coverArt: 'images/image-3.jpeg',
    year: 2025,
    tracks: [{
      title: 'TOO COOL',
      isLiked: true,
      trackId: 'track-3',
      audio: 'media/TOO COOL (Clean Version)(MP3_160K).mp3'
    }]
  }]
}, {
  artist: 'Nujabes',
  artistImage: 'images/image-artist-4.jpeg',
  artistId: '4',
  albums: [{
    albumId: 'album-5',
    albumTitle: 'Metaphorical Music',
    featuredArtist: 'Substantial',
    coverArt: 'images/image-5.jpeg',
    year: 2025,
    tracks: [{
      title: 'Think Different',
      isLiked: true,
      trackId: 'track-9',
      audio: 'media/Think Different(MP3_160K) (1).mp3'
    }]
  }, {
    albumId: 'album-7',
    albumTitle: 'Modal Soul',
    featuredArtist: 'Uyama Hiroto',
    coverArt: 'images/image-7.jpeg',
    year: 2023,
    tracks: [{
      title: 'Feather',
      isLiked: true,
      trackId: 'track-15',
      audio: 'media/Feather (feat. Cise Starr _ Akin from CYNE)(MP3_160K) (1).mp3'
    }]
  }]
}, {
  artist: 'Jaxon Mune',
  artistImage: 'images/image-artist-5.jpeg',
  artistId: '5',
  albums: [{
    albumId: 'album-6',
    albumTitle: '512 To The 210',
    coverArt: 'images/image-6.jpeg',
    year: 2024,
    tracks: [{
      title: 'Tension',
      isLiked: true,
      trackId: 'track-6',
      audio: 'media/Tension(MP3_160K).mp3'
    }]
  }]
}
]


export const allTracks = await Promise.all(
  musicLibrary.flatMap((artist) => {
    return (
      artist.albums.flatMap(album => album.tracks.map(async (track) => ({
        ...track,
        artist: artist.artist,
        coverArt: album.coverArt,
        album: album.albumTitle,
        duration: await getDuration(track.audio)
      })))
    )
  })
);

export const allAlbums = musicLibrary.flatMap((artist) => {
  return (
    artist.albums.map((album) => ({
      ...album,
      artist: artist.artist,
      artistImage: artist.artistImage
    }))
  )
});

/*export const userPlaylists = [
  {
    playlistId: 'playlist-2',
    playlistTitle: 'Dreamville & Friends',
    description: 'Introspective bars and smooth hip-hop.',
    coverArt: 'images/image-playlist-1.jpeg',
    trackIds: ['track-1', 'track-2', 'track-7', 'track-8', 'track-4', 'track-20']
  },
  {
    playlistId: 'playlist-3',
    playlistTitle: 'Lo-Fi & Chill Beats',
    description: 'Relaxing instrumental and jazz-hop vibes.',
    coverArt: 'images/image-playlist-2.jpeg',
    trackIds: ['track-9', 'track-15', 'track-6']
  },
  {
    playlistId: 'playlist-4',
    playlistTitle: 'Vibe & Confidence',
    description: 'High-energy tracks to set the mood.',
    coverArt: 'images/image-playlist-3.jpeg',
    trackIds: ['track-1', 'track-3', 'track-6']
  }
];

export const allPlaylists = userPlaylists.map((playlist) => ({
  ...playlist,
  tracks: playlist.trackIds
    .map((id) => allTracks.find((track) => track.trackId === id))
    .filter(Boolean)
}));
*/