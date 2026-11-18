import { BottomPlaybar } from "../../components/BottomPlaybar";
import { Sidebar } from "../../components/Sidebar";
import { musicLibrary } from "../../data/music";
import './AlbumsDetailPage.css';

export function AlbumsDetailPage({ currentIndex, setCurrentIndex, songs }) {
  const artist = musicLibrary[currentIndex];
  const album = artist.albums[0];
  const allTracks = album.tracks.map((track) => ({
    ...track,
    artist: artist.artist
  }))

  return (
    <div className="app-container">

      <Sidebar />

      <main className="main-content">

        <section className="album-hero">
          <img className="album-hero-cover cover-1" src={album.coverArt} />
          <div className="album-hero-details">
            <span className="album-type">ALBUM</span>
            <h1>{album.albumTitle}</h1>
            <div className="album-metadata">
              <span className="artist-link">{artist.artist}</span>
              <span className="dot">•</span>
              <span className="release-year">{album.year}</span>
              <span className="dot">•</span>
              <span className="track-count">{allTracks.length} songs, 8 min 20 sec</span>
            </div>
          </div>
        </section>

        <section className="album-actions-bar">
          <button className="play-album-btn">&#9654; Play</button>
          <button className="favorite-album-btn" title="Save to Liked">❤️</button>
        </section>

        <section className="songs-section">
          <table className="song-list">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Plays</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {allTracks.map((track, index) => {
                return (
                  <tr className="song-row" data-src={"tracks/doomed.mp3"}>
                    <td>0{index + 1}</td>
                    <td className="track-details">
                      <div>
                        <p className="title">{track.title}</p>
                        <p className="artist">{track.artist}</p>
                      </div>
                    </td>
                    <td>1,240,500</td>
                    <td>4:30</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>

      </main>

      <BottomPlaybar
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
        songs={songs}
      />

    </div>
  )
}
