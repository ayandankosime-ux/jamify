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
import { allPlaylists, allTracks } from './data/music';
import { BottomPlaybar } from './components/BottomPlaybar';
import { Sidebar } from './components/Sidebar';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [artistPageIndex, setArtistPageIndex] = useState(0);
  const [albumPageIndex, setAlbumPageIndex] = useState(0);
  const [playlistPageIndex, setPlaylistPageIndex] = useState(0);
  const [musicArray, setMusicArray] = useState(allTracks);
  const [playlistArray, setPlaylistArray] = useState(allPlaylists);

  return (
    <>
      <div className="app-container">
        <BrowserRouter>

          <Sidebar 
            setPlaylistPageIndex={setPlaylistPageIndex}
            playlistArray={playlistArray}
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
                  setPlaylistArray={setPlaylistArray}
                  playlistArray={playlistArray}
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
