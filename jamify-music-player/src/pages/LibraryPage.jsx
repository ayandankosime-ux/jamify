import { Sidebar } from '../components/Sidebar';
import { useState } from 'react';
import { allAlbums, allTracks } from '../data/music';
import { Link } from 'react-router';
import formatTime from '../utils/formatTime';


export function LibraryPage({
  setCurrentIndex,
  setMusicArray,
  setAlbumPageIndex,
  setIsPlaying

}) {
  const [searchItem, setSearchItem] = useState('');
  const [filteredTracks, setFilteredTracks] = useState(allTracks);
  const [filteredAlbums, setFilteredAlbums] = useState(allAlbums);

  const handleSearchInput = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    setSearchItem(searchTerm);

    const filteredTrackList = allTracks.filter((track) =>
      track.album.toLowerCase().includes(searchTerm)
      || track.artist.toLowerCase().includes(searchTerm)
      || track.title.toLowerCase().includes(searchTerm)
    );

    const filteredAlbumsList = allAlbums.filter((album) =>
      album.albumTitle.toLowerCase().includes(searchTerm)
      || album.artist.toLowerCase().includes(searchTerm)
    );

    setFilteredTracks(filteredTrackList);
    setFilteredAlbums(filteredAlbumsList);

    console.log(filteredAlbums);
  }

  console.log()


  return (
    <>
      <div className="app-container">

        <Sidebar />

        <main className="main-content">

          {/* <Header pageName='Your Library' placeholder='Search local tracks...' /> */}

          <header className="top-header">
            <h1>Your Library</h1>
            <div className="search-box">
              <input
                type="text"
                id="searchInput"
                value={searchItem}
                placeholder="Search local tracks..."
                onInput={handleSearchInput}
              />

            </div>
          </header>

          <section className="collection-grid">

            {filteredAlbums.map((album) => {
              const originalAlbumIndex = allAlbums.findIndex(a => a.albumId === album.albumId);

              function handleAlbumClick() {
                setAlbumPageIndex(originalAlbumIndex);
              }

              return (
                <>
                  <Link to='/album-details' className='card-link link' key={album.albumId}>
                    <div className='card' onClick={handleAlbumClick}>
                      <img className='background-image' src={album.coverArt} />
                      <div className="card-details">
                        <span className="time-tag">Album</span>
                        <div className="card-info">
                          <h3>{album.albumTitle}</h3>
                          <p>{album.artist}</p>
                        </div>
                      </div>
                    </div>

                  </Link>
                </>

              );
            })}

          </section>

          <section className="top-songs">
            <h2>Queue / Songs</h2>
            <table className="song-list">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Title & Artist</th>
                  <th>Album</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>

                {filteredTracks.map((track, index) => {

                  function handleClick() {
                    const originalIndex = allTracks.findIndex((t) => t.trackId === track.trackId);

                    setCurrentIndex(originalIndex);
                    setMusicArray(allTracks);
                    setIsPlaying(true);
                  }

                  function handleLikeButtonClick() {
                    if (track.isLiked === true) {
                      track.isLiked = false;

                    } else {
                      track.isLiked = true;

                    }
                  }

                  return (
                    <>
                      <tr
                        className="song-row"
                        data-src={track.audio}
                        key={track.trackId}
                        onClick={handleClick}
                      >

                        <td>{index + 1}</td>
                        <td className="track-details">
                          <img className="thumb" src={track.coverArt} />
                          <div>
                            <p className="title">{track.title}</p>
                            <p className="artist">{track.artist}</p>
                          </div>
                        </td>
                        <td>{track.album}</td>
                        <td>{formatTime(track.duration)}</td>
                        <td>
                          <button
                            className="like-btn"
                            title="Remove from Liked"
                            onClick={handleLikeButtonClick}
                            title="Add to Liked"
                          >
                            ❤️
                          </button>
                        </td>
                      </tr>
                    </>
                  )
                })}

              </tbody>
            </table>
          </section>

        </main>

      </div>
    </>
  )
}