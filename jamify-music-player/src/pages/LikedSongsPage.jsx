import { BottomPlaybar } from '../components/BottomPlaybar';
import { Sidebar } from '../components/Sidebar';
import { allTracks } from '../data/music';
import './LikedSongsPage.css'

export function LikedSongsPage() {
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
              <p className="hero-meta"><span id="likedCount">{likedSongs.length}</span> tracks saved</p>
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

                    function handleLikeButtonClick() {
                      if (track.isLiked === true) {
                        track.isLiked = false;

                      } else {
                        track.isLiked = true;

                      }

                      console.log(track.isLiked);
                    }

                    return (
                      <tr className="song-row" data-src={track.audio} key={track.trackId} >
                        <td>{index + 1}</td>
                        <td className="track-details">
                          <img className="thumb cover-1" src={track.coverArt} />
                          <div>
                            <p className="title">{track.title}</p>
                            <p className="artist">{track.artist}</p>
                          </div>
                        </td>
                        <td>{track.album}</td>
                        <td>4:30</td>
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

        <BottomPlaybar />

      </div>
    </>
  )
}