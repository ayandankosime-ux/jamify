import { Link } from "react-router";
import { BottomPlaybar } from "../../components/BottomPlaybar";
import { Sidebar } from "../../components/Sidebar";
import { allAlbums, allTracks, musicLibrary } from "../../data/music";
import './ArtistsDetailPage.css';


export function ArtistsDetailPage({ 
  currentIndex, 
  setCurrentIndex, 
  artistPageIndex, 
  setAlbumPageIndex, 
  musicArray, 
  setMusicArray,
  isPlaying,
  setIsPlaying

}) {
  const artist = musicLibrary[artistPageIndex];
  const albums = allAlbums.filter((album) => (album.artist === artist.artist))
  const artistTracks = allTracks.filter((track) => {
    return (track.artist === artist.artist);
  });

  function handleArrayChangeOnClick() {
    setMusicArray(artistTracks);
  }


  return (
    <div className="app-container">

      <Sidebar />

      <main className="main-content">

        <section className="artist-hero banner-artist-1">
          <div className="artist-hero-content">
            <h1>{artist.artist}</h1>
            <div className="artist-actions">
              <button className="play-artist-btn">&#9654; Play</button>
              <button className="follow-btn">Follow</button>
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
                <th>Plays</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {artistTracks.map((track, index) => {
                function handleClick() {
                  const originalIndex = artistTracks.findIndex((t) => t.trackId === track.trackId);

                  setCurrentIndex(originalIndex);
                  setIsPlaying(true);
                  handleArrayChangeOnClick();
                }

                console.log(track.title, index, track.trackId,);

                return (
                  <tr
                    className="song-row"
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
                    <td>1,240,500</td>
                    <td>4:30</td>
                  </tr>
                )
              })}

            </tbody>
          </table>
        </section>

        <h2>Discography</h2>
        <section className="artist-albums-section">

          {albums.map((album) => {
            function handleClick() {
              const originalIndex = allAlbums.findIndex(a => a.albumId === album.albumId);

              setAlbumPageIndex(originalIndex);
            }
            return (
              <Link to='/album-details' key={album.albumId} className="link">
                <div className="albums-grid"  onClick={handleClick}>
                  <div className="album-card">
                    <img className="album-cover" src={album.coverArt} />
                    <div className="album-info">
                      <h3 className="album-title">{album.albumTitle}</h3>
                      <span className="album-meta">Album • {album.tracks.length} Tracks</span>
                    </div>
                  </div>
                </div>
              </Link>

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
  )
}