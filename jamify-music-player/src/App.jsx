import { BrowserRouter, Route, Routes } from 'react-router';
import { LibraryPage } from './pages/LibraryPage';
import { AlbumsPage } from './pages/AlbumsPage';
import { ArtistsPage } from './pages/ArtistsPage';
import { LikedSongsPage } from './pages/LikedSongsPage';
import { LocalFilesPage } from './pages/LocalFilesPage';
import { NewPlaylistsPage } from './pages/NewPlaylistsPage';
import { ArtistsDetailPage } from './pages/details/ArtistsDetailPage';
import { AlbumsDetailPage } from './pages/details/AlbumsDetailPage';
import { PlaylistPage } from './pages/PlaylistPage';
import { useState } from 'react';
import './App.css';
import { allTracks } from './data/music';
import { BottomPlaybar } from './components/BottomPlaybar';
import { Sidebar } from './components/Sidebar';

function App() {
  const [userPlaylists, setUserPlaylists] = useState([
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
  ]);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [artistPageIndex, setArtistPageIndex] = useState(0);
  const [albumPageIndex, setAlbumPageIndex] = useState(0);
  const [playlistPageIndex, setPlaylistPageIndex] = useState(0);
  const [musicArray, setMusicArray] = useState(allTracks);
  const allPlaylists = userPlaylists.map((playlist) => ({
    ...playlist,
    tracks: playlist.trackIds
      .map((id) => allTracks.find((track) => track.trackId === id))
      .filter(Boolean)
  }));
  const [playlistTitle, setPlaylistTitle] = useState(allPlaylists); 

  return (
    <>
      <div className="app-container">
        <BrowserRouter>

          <Sidebar
            setPlaylistPageIndex={setPlaylistPageIndex}
            playlistTitle={playlistTitle}
            userPlaylists={userPlaylists}
          />

          <Routes>
            <Route
              path='/'
              element={
                <LibraryPage
                  setCurrentIndex={setCurrentIndex}
                  currentIndex={currentIndex}
                  musicArray={musicArray}
                  setMusicArray={setMusicArray}
                  setAlbumPageIndex={setAlbumPageIndex}
                  setIsPlaying={setIsPlaying}
                  isPlaying={isPlaying}
                />
              }
            />

            <Route
              path='/albums'
              element={
                <AlbumsPage
                  setCurrentIndex={setCurrentIndex}
                  currentIndex={currentIndex}
                  setAlbumPageIndex={setAlbumPageIndex}
                  musicArray={musicArray}
                  setIsPlaying={setIsPlaying}
                  isPlaying={isPlaying}
                />
              }
            />

            <Route
              path='/artists'
              element={
                <ArtistsPage
                  setCurrentIndex={setCurrentIndex}
                  currentIndex={currentIndex}
                  setArtistPageIndex={setArtistPageIndex}
                  artistPageIndex={artistPageIndex}
                  musicArray={musicArray}
                  setIsPlaying={setIsPlaying}
                  isPlaying={isPlaying}
                />
              }
            />

            <Route
              path='/liked-songs'
              element={
                <LikedSongsPage
                  setCurrentIndex={setCurrentIndex}
                  currentIndex={currentIndex}
                  setMusicArray={setMusicArray}
                  musicArray={musicArray}
                  setIsPlaying={setIsPlaying}
                  isPlaying={isPlaying}
                />
              }
            />

            <Route
              path='/local-files'
              element={
                <LocalFilesPage
                  setCurrentIndex={setCurrentIndex}
                  currentIndex={currentIndex}
                />
              }
            />

            <Route
              path='/new-playlists'
              element={
                <NewPlaylistsPage
                  setCurrentIndex={setCurrentIndex}
                  currentIndex={currentIndex}
                  userPlaylists={userPlaylists}
                  setUserPlaylists={setUserPlaylists}
                  setPlaylistTitle={setPlaylistTitle}
                />
              }
            />

            <Route
              path='/playlist'
              element={
                <PlaylistPage
                  setCurrentIndex={setCurrentIndex}
                  currentIndex={currentIndex}
                  setMusicArray={setMusicArray}
                  setIsPlaying={setIsPlaying}
                  playlistPageIndex={playlistPageIndex}
                  allPlaylists={allPlaylists}
                  setPlaylistTitle={setPlaylistTitle}
                  setUserPlaylists={setUserPlaylists}
                  userPlaylists={userPlaylists}
                />
              }
            />

            <Route
              path='/artist-details'
              element={
                <ArtistsDetailPage
                  setCurrentIndex={setCurrentIndex}
                  currentIndex={currentIndex}
                  artistPageIndex={artistPageIndex}
                  setAlbumPageIndex={setAlbumPageIndex}
                  musicArray={musicArray}
                  setMusicArray={setMusicArray}
                  setIsPlaying={setIsPlaying}
                  isPlaying={isPlaying}
                />
              }
            />

            <Route
              path='/album-details'
              element={
                <AlbumsDetailPage
                  setCurrentIndex={setCurrentIndex}
                  currentIndex={currentIndex}
                  albumPageIndex={albumPageIndex}
                  setMusicArray={setMusicArray}
                  musicArray={musicArray}
                  setIsPlaying={setIsPlaying}
                  isPlaying={isPlaying}
                  setArtistPageIndex={setArtistPageIndex}
                />
              }
            />

          </Routes>
        </BrowserRouter>
      </div>

      <BottomPlaybar
        setCurrentIndex={setCurrentIndex}
        currentIndex={currentIndex}
        musicArray={musicArray}
        setIsPlaying={setIsPlaying}
        isPlaying={isPlaying}
      />
    </>
  )
}

export default App
