import { Sidebar } from '../components/Sidebar';
import { allTracks } from '../data/music';
import formatTime from '../utils/formatTime';
import './LikedSongsPage.css'

export function LikedSongsPage({
  setCurrentIndex,
  setMusicArray, 
  setIsPlaying
}) {
  const likedSongs = allTracks.filter((song) => song.isLiked === true);

  return (
    <>
      <div className="app-container">

        <Sidebar />

        <main className="main-content">

          <section className="liked-hero">
            <div className="hero-icon">❤️</div>
            <div className="hero-details">
              <span className="hero-type">PLAYLIST</span>
              <h1>Liked Songs</h1>
              <p className="hero-meta"><span id="likedCount">{likedSongs.length}</span> {likedSongs.length === 1 ? "track" : "tracks"} saved</p>
            </div>
          </section>

          <section className="songs-section">
            <table className="song-list">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Title & Artist</th>
                  <th>Album</th>
                  <th>Time</th>
                  <th></th>
                </tr>
              </thead>
              <tbody id="likedSongsBody">

                {likedSongs.map((track, index) => {
                  const originalIndex = likedSongs.findIndex(t => (t.trackId === track.trackId));

                  console.log(originalIndex);

                  function handleClick() {
                    setCurrentIndex(originalIndex);
                    setMusicArray(likedSongs);

                    setIsPlaying(true);

                  }

                  function handleLikeButtonClick() {
                    if (track.isLiked === true) {
                      track.isLiked = false;

                    } else {
                      return

                    }
                  }

                  console.log(track.title, track.isLiked);

                  return (
                    <tr className="song-row" data-src={track.audio} key={track.trackId} onClick={handleClick}>
                      <td>{index + 1}</td>
                      <td className="track-details">
                        <img className="thumb cover-1" src={track.coverArt} />
                        <div>
                          <p className="title">{track.title}</p>
                          <p className="artist">{track.artist}</p>
                        </div>
                      </td>
                      <td>{track.album}</td>
                      <td>{formatTime(track.duration)}</td>
                      <td>
                        <button className="remove-like-btn" title="Remove from Liked" onClick={handleLikeButtonClick}>❤️</button>
                      </td>
                    </tr>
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