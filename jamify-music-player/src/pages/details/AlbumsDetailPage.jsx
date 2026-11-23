import { BottomPlaybar } from "../../components/BottomPlaybar";
import { Sidebar } from "../../components/Sidebar";
import { allAlbums, musicLibrary } from "../../data/music";
import { Link } from "react-router";
import './AlbumsDetailPage.css';

export function AlbumsDetailPage({
  currentIndex,
  setCurrentIndex,
  albumPageIndex,
  musicArray,
  setMusicArray,
  isPlaying,
  setIsPlaying, 
  setArtistPageIndex

}) {
  /*const artist = allAlbums[albumPageIndex];
  const album = artist.albums[0];
  const allTracks = album.tracks.map((track) => ({
    ...track,
    artist: artist.artist,
    coverArt: artist.albums[0].coverArt
  }))*/

  const album = allAlbums[albumPageIndex];
  const tracks = album.tracks.map(track => ({
    ...track,
    artist: album.artist,
    coverArt: album.coverArt
  }));

  function handleArrayChangeOnClick() {
    if (isPlaying === false) {
      setIsPlaying(true);

    } else {
      setIsPlaying(false);

    }
    setMusicArray(tracks);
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
          <img className="album-hero-cover cover-1" src={album.coverArt} />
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
              <span className="track-count">{album.tracks.length} {album.tracks.length === 1 ? 'song' : 'songs'}, 8 min 20 sec</span>
            </div>
          </div>
        </section>

        <section className="album-actions-bar">
        <button className="play-album-btn" onClick={handleArrayChangeOnClick}>&#9654; {isPlaying === false ? 'Play' : 'Pause'}</button>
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
              {tracks.map((track, index) => {
                function handleClick() {
                  const originalIndex = tracks.findIndex((t) => t.trackId === track.trackId);

                  setCurrentIndex(originalIndex);
                  setIsPlaying(true);
                  handleArrayChangeOnClick();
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
        setCurrentIndex={setCurrentIndex}
        currentIndex={currentIndex}
        musicArray={musicArray}
        setIsPlaying={setIsPlaying}
        isPlaying={isPlaying}
      />

    </div >
  )
}
