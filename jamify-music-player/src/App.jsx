import { BrowserRouter, Route, Routes } from 'react-router';
import { LibraryPage } from './pages/LibraryPage';
import { AlbumsPage } from './pages/AlbumsPage';
import { ArtistsPage } from './pages/ArtistsPage';
import { LikedSongsPage } from './pages/LikedSongsPage';
import { LocalFilesPage } from './pages/LocalFilesPage';
import { NewPlaylistsPage } from './pages/NewPlaylistsPage';
import { ArtistsDetailPage } from './pages/details/ArtistsDetailPage';
import { AlbumsDetailPage } from './pages/details/AlbumsDetailPage';
import './App.css';
import { useState } from 'react';

function App() {
  const [playerTrackId, setPlayerTrackId] = useState('track-2');

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path='/'
            element={
              <LibraryPage
                setPlayerTrackId={setPlayerTrackId}
              />
            }
          />

          <Route
            path='/albums'
            element={
              <AlbumsPage
                setPlayerTrackId={setPlayerTrackId}
              />
            }
          />

          <Route
            path='/artists'
            element={
              <ArtistsPage
                setPlayerTrackId={setPlayerTrackId}
              />
            }
          />

          <Route
            path='/liked-songs'
            element={
              <LikedSongsPage
                setPlayerTrackId={setPlayerTrackId}
              />
            }
          />

          <Route
            path='/local-files'
            element={
              <LocalFilesPage
                setPlayerTrackId={setPlayerTrackId}
              />
            }
          />

          <Route
            path='/new-playlists'
            element={
              <NewPlaylistsPage
                setPlayerTrackId={setPlayerTrackId}
              />
            }
          />

          <Route
            path='/artist-details'
            element={
              <ArtistsDetailPage
                setPlayerTrackId={setPlayerTrackId}
              />
            }
          />

          <Route
            path='/album-details'
            element={
              <AlbumsDetailPage
                setPlayerTrackId={setPlayerTrackId}
              />
            }
          />
          
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
