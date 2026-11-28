import { Link } from 'react-router';
import { allAlbums, allTracks, musicLibrary } from '../../data/music';
import './ArtistsDetailPage.css';
import formatTime from '../../utils/formatTime';

export function ArtistsDetailPage({
  setCurrentIndex,
  artistPageIndex,
  setAlbumPageIndex,
  setMusicArray,
  setIsPlaying
}) {
  const artist = musicLibrary[artistPageIndex];

  if (!artist) {
    return <main className="main-content"><p>Artist not found.</p></main>;
  }

  const albums = allAlbums.filter((album) => album.artist === artist.artist);
  const artistTracks = allTracks.filter((track) => track.artist === artist.artist);

  function handlePlayArtist() {
    if (artistTracks.length > 0) {
      setMusicArray(artistTracks);
      setCurrentIndex(0);
      setIsPlaying(true);
    }
  }

  return (
    <main className="main-content">
      <section className="artist-hero banner-artist-1">
        <div className="artist-hero-content">
          <h1>{artist.artist}</h1>
          <div className="artist-actions">
            <button className="play-artist-btn" onClick={handlePlayArtist}>
              ▶ Play
            </button>
          </div>
        </div>
      </section>

      <section className="songs-section">
        <h2>Popular Songs</h2>
        <table className="song-list">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Album</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {artistTracks.map((track, index) => {
              function handleClick() {
                setMusicArray(artistTracks);
                setCurrentIndex(index);
                setIsPlaying(true);
              }

              return (
                <tr className="song-row" key={track.trackId}>
                  <td className="page-index" onClick={handleClick}>
                    <span className="index-number">
                      {index + 1 < 10 ? `0${index + 1}` : `${index + 1}`}
                    </span>
                    <span className="play-icon">▶</span>
                  </td>
                  <td className="track-details">
                    <img className="thumb" src={track.coverArt} alt={track.title} />
                    <div>
                      <p className="title">{track.title}</p>
                      <p className="artist">{track.artist}</p>
                    </div>
                  </td>
                  <td>{track.album}</td>
                  <td>{formatTime(track.duration)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <h2>Discography</h2>
      <section className="artist-albums-section">
        {albums.map((album) => {
          function handleClick() {
            const originalIndex = allAlbums.findIndex((a) => a.albumId === album.albumId);
            setAlbumPageIndex(originalIndex);
          }

          return (
            <Link to="/album-details" key={album.albumId} className="link">
              <div className="albums-grid" onClick={handleClick}>
                <div className="album-card">
                  <img className="album-cover" src={album.coverArt} alt={album.albumTitle} />
                  <div className="album-info">
                    <h3 className="album-title">{album.albumTitle}</h3>
                    <span className="album-meta">Album • {album.tracks.length} Tracks</span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </section>
    </main>
  );
}
