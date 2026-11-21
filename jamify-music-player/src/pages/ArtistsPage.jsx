import { Header } from '../components/Header';
import { BottomPlaybar } from '../components/BottomPlaybar';
import { Sidebar } from '../components/Sidebar';
import { musicLibrary } from '../data/music';
import { Link } from 'react-router';
import './ArtistsPage.css';


export function ArtistsPage({ currentIndex, setCurrentIndex, setArtistPageIndex, musicArray }) {
  const artists = musicLibrary;

  return (
    <>
      <div className="app-container">

        <Sidebar />

        <main className="main-content">

          <Header pageName='Artists' placeholder='Search artists...' />

          <section className="artists-grid">

            {artists.map((artist, index) => {
              const allTracks = artists.flatMap((artist) => {
                return (
                  artist.albums
                )
              })

              function handleClick() {
                setArtistPageIndex(index);
              }

              return (
                <div className="artist-card" data-artist="Moses Sumney" key={artist.artistId} onClick={handleClick}>
                  <Link to='/artist-details' className='link'>
                    <img className="artist-avatar avatar-1" src={artist.artistImage} />
                    <div className="artist-info">
                      <h3 className="artist-name">{artist.artist}</h3>
                      <span className="artist-meta">{artist.albums.length} Album • { } Tracks</span>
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
        />

      </div>
    </>
  )
}