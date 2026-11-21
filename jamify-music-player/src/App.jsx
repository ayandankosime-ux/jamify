import { BrowserRouter, Route, Routes } from 'react-router';
import { LibraryPage } from './pages/LibraryPage';
import { AlbumsPage } from './pages/AlbumsPage';
import { ArtistsPage } from './pages/ArtistsPage';
import { LikedSongsPage } from './pages/LikedSongsPage';
import { LocalFilesPage } from './pages/LocalFilesPage';
import { NewPlaylistsPage } from './pages/NewPlaylistsPage';
import { ArtistsDetailPage } from './pages/details/ArtistsDetailPage';
import { AlbumsDetailPage } from './pages/details/AlbumsDetailPage';
import { useState } from 'react';
import './App.css';
import { allTracks } from './data/music';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [artistPageIndex, setArtistPageIndex] = useState(0);
  const [albumPageIndex, setAlbumPageIndex] = useState(0);
  const [musicArray, setMusicArray] = useState(allTracks);

  return (
    <>
      <BrowserRouter>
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
            path='/artist-details'
            element={
              <ArtistsDetailPage
              setCurrentIndex={setCurrentIndex}
              currentIndex={currentIndex}
              artistPageIndex={artistPageIndex}
              setAlbumPageIndex={setAlbumPageIndex}
              musicArray={musicArray}
              setMusicArray={setMusicArray}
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
              />
            }
          />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
