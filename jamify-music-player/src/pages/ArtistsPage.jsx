import { BottomPlaybar } from '../components/BottomPlaybar';
import { Sidebar } from '../components/Sidebar';
import { musicLibrary } from '../data/music';
import { useState } from 'react';
import { Link } from 'react-router';
import './ArtistsPage.css';


export function ArtistsPage({
  currentIndex,
  setCurrentIndex,
  setArtistPageIndex,
  musicArray,
  setIsPlaying,
  isPlaying
}) {
  const [searchItem, setSearchItem] = useState('');
  const [filteredArtist, setFilteredArtist] = useState(musicLibrary);

  function handleSearchInput(e) {
    const searchTerm = e.target.value.toLowerCase();
    setSearchItem(searchTerm);

    const filteredArtistList = musicLibrary.filter((artist) => artist.artist.toLowerCase().includes(searchTerm));

    setFilteredArtist(filteredArtistList);
    console.log(searchTerm);
  }

  

  return (
    <>
      <div className="app-container">

        <Sidebar />

        <main className="main-content">

          {/*<Header pageName='Artists' placeholder='Search artists...' /> */}

          <header className="top-header">
            <h1>Artists</h1>
            <div className="search-box">
              <input
                type="text"
                id="searchInput"
                value={searchItem}
                placeholder="Search artists..."
                onInput={handleSearchInput}
              />
            </div>
          </header>

          <section className="artists-grid">

            {filteredArtist.map((artist, index) => {
              function handleClick() {
                setArtistPageIndex(index);
              }

              const tracks = artist.albums.flatMap(album => album.tracks);
              console.log(tracks);

              return (
                <div
                  className="artist-card"
                  data-artist="Moses Sumney"
                  key={artist.artistId}
                  onClick={handleClick}
                >

                  <Link to='/artist-details' className='link'>
                    <img className="artist-avatar" src={artist.artistImage} />
                    <div className="artist-info">
                      <h3 className="artist-name">{artist.artist}</h3>
                      <span className="artist-meta">{artist.albums.length} Album • {tracks.length } {tracks.length === 1 ? 'Track' : 'Tracks'}</span>
                    </div>
                  </Link>

                </div>
              )
            })}

          </section>

        </main>

        <BottomPlaybar
          setCurrentIndex={setCurrentIndex}
          currentIndex={currentIndex}
          musicArray={musicArray}
          setIsPlaying={setIsPlaying}
          isPlaying={isPlaying}
        />

      </div>
    </>
  )
}