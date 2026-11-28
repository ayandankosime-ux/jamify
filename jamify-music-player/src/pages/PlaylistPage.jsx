import formatTime from "../utils/formatTime";
import formatTotalDuration from "../utils/formatTotalDuration";
import './PlaylistPage.css';


export function PlaylistPage({
  setCurrentIndex,
  setMusicArray,
  setIsPlaying,
  playlistPageIndex,
  setPlaylistArray,
  playlistArray

}) {
  const selectedPlaylist = playlistArray[playlistPageIndex];

  if (!selectedPlaylist) {
    return <main className="main-content"><p>Playlist not found.</p></main>;
  }

  const tracks = selectedPlaylist.tracks;
  const totalDuration = tracks.map(t => t.duration).reduce((total, duration) => total + duration, 0);

  function handleArrayChangeOnClick() {
    setCurrentIndex(0);
    setIsPlaying(true);
    setMusicArray(tracks);
  }

  function handleDeletePlaylist() {
    const currentPlaylistIndex = playlistArray.findIndex(p => p.playlistId === selectedPlaylist.playlistId);

    console.log(`deleted playlist ${playlistArray[currentPlaylistIndex].playlistTitle}`);

    const updatedPlaylists = playlistArray.filter(
      p => p.playlistId !== selectedPlaylist.playlistId
    );

    setPlaylistArray(updatedPlaylists);
  }


  return (
    <>

      <main className="main-content">

        <section className="playlist-hero">
          <img className="playlist-hero-cover" src={selectedPlaylist.coverArt} />
          <div className="playlist-hero-details">
            <span className="playlist-type">PLAYLIST</span>
            <h1>{selectedPlaylist.playlistTitle}</h1>
            <p className="playlist-description">{selectedPlaylist.description}</p>
            <div className="playlist-metadata">
              <span className="creator-name">You</span>
              <span className="dot">•</span>
              <span className="track-count">{selectedPlaylist.tracks.length} {selectedPlaylist.tracks.length === 1 ? 'song' : 'songs'}, {formatTotalDuration(totalDuration)}</span>
            </div>
          </div>
        </section>

        <section className="playlist-actions-bar">
          <button className="play-playlist-btn" onClick={handleArrayChangeOnClick}>&#9654; Play</button>
          <button className="add-tracks-btn">+ Add Songs</button>
          <button className="delete-playlist-btn" title="Delete Playlist" onClick={handleDeletePlaylist}>🗑️</button>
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
            <tbody>
              {tracks.map((track, index) => {
                function handleClick() {
                  setCurrentIndex(index);
                  setIsPlaying(true);
                  setMusicArray(tracks);
                }

                function handleTrackDeletion(e) {
                  e.stopPropagation();

                  const updatedTracks = tracks.filter(t => t.trackId !== track.trackId);
                  const updatedPlaylists = playlistArray.map(playlist =>
                    playlist.playlistId === selectedPlaylist.playlistId
                      ? { ...playlist, tracks: updatedTracks }
                      : playlist
                  );

                  setPlaylistArray(updatedPlaylists);
                }

                return (
                  <tr
                    className="song-row"
                    key={track.trackId}
                  >
                    <td
                      className="page-index"
                      onClick={handleClick}
                    >
                      <span className="index-number">0{index + 1}</span>
                      <span className="play-icon">▶</span>
                    </td>


                    <td className="track-details">
                      <img className="thumb" src={track.coverArt} />
                      <div>
                        <p className="title">{track.title}</p>
                        <p className="artist">{track.artist}</p>
                      </div>
                    </td>
                    <td>{track.album}</td>
                    <td>{formatTime(track.duration)}</td>
                    <td className="row-actions">
                      <button
                        className="remove-track-btn"
                        title="Remove from playlist"
                        onClick={handleTrackDeletion}
                      >✕</button>
                    </td>
                  </tr>
                )
              })}

            </tbody>
          </table>
        </section>

      </main>
    </>


  )
}