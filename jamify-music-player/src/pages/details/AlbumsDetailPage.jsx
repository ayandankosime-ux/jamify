import { Sidebar } from "../../components/Sidebar";
import { allAlbums, allTracks, musicLibrary } from "../../data/music";
import formatTime from "../../utils/formatTime";
import { Link } from "react-router";
import './AlbumsDetailPage.css';

export function AlbumsDetailPage({
  setCurrentIndex,
  albumPageIndex,
  setMusicArray,
  setIsPlaying,
  setArtistPageIndex

}) {

  const album = allAlbums[albumPageIndex];
  /*const tracks = album.tracks.map(track => ({
    ...track,
    artist: album.artist,
    coverArt: album.coverArt
  }));*/

  const tracks = album.tracks.flatMap(track => (
    allTracks.filter(t => t.trackId === track.trackId)
  ))

  console.log(tracks);

  const totalDuration = tracks.map(track => track.duration).reduce((acc, duration) => acc + duration);




  console.log(totalDuration);

  function formatTotalDuration(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);

    return `${min} min, ${sec} sec`
  }

  function handleArrayChangeOnClick() {
    setMusicArray(tracks);
    setCurrentIndex(0);
    setIsPlaying(true);
  }

  function handleArtistDetailsPageUpdate() {
    const originalIndex = musicLibrary.findIndex((a) => a.artist === album.artist);

    setArtistPageIndex(originalIndex);
  }

  return (
    <div className="app-container">

      <Sidebar />

      <main className="main-content">

        <section className="album-hero">
          <img className="album-hero-cover" src={album.coverArt} />
          <div className="album-hero-details">
            <span className="album-type">ALBUM</span>
            <h1>{album.albumTitle}</h1>
            <div className="album-metadata">
              <Link to='/artist-details' className="link">
                <span className="artist-link" onClick={handleArtistDetailsPageUpdate}>
                  {album.artist}
                </span>
              </Link>

              <span className="dot">•</span>
              <span className="release-year">{album.year}</span>
              <span className="dot">•</span>
              <span className="track-count">{album.tracks.length} {album.tracks.length === 1 ? 'song' : 'songs'}, {formatTotalDuration(totalDuration)}</span>
            </div>
          </div>
        </section>

        <section className="album-actions-bar">
          <button className="play-album-btn" onClick={handleArrayChangeOnClick}>&#9654;</button>
          <button className="favorite-album-btn" title="Save to Liked">❤️</button>
        </section>

        <section className="songs-section">
          <table className="song-list">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {tracks.map((track, index) => {
                function handleClick() {
                  setCurrentIndex(index);
                  setIsPlaying(true);
                  setMusicArray(tracks);
                }



                return (
                  <tr
                    className="song-row"
                    data-src={track.audio}
                    key={track.trackId}
                    onClick={handleClick}
                  >
                    <td>0{index + 1}</td>
                    <td className="track-details">
                      <img
                        className="thumb"
                        src={track.coverArt}
                      />
                      <div>
                        <p className="title">{track.title}</p>
                        <p className="artist">{track.artist}</p>
                      </div>
                    </td>
                    <td>{formatTime(track.duration)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>

      </main>

    </div >
  )
}
