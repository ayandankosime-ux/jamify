import { Sidebar } from '../components/Sidebar';
import { allTracks } from '../data/music';
import formatTime from '../utils/formatTime';
import './NewPlaylistsPage.css'

export function NewPlaylistsPage() {
  

  return (
    <>
      <div className="app-container">

        <Sidebar />

        <main className="main-content">

          <header className="top-header">
            <h1>Create Playlist</h1>
          </header>

          <section className="create-playlist-section">
            <div className="playlist-form-card">
              <div className="playlist-cover-uploader" id="coverUploader" title="Click to change cover">
                <span>🎵</span>
                <p>Upload Cover</p>
              </div>

              <div className="playlist-inputs">
                <div className="input-group">
                  <label for="playlistName">Playlist Name</label>
                  <input type="text" id="playlistName" placeholder="My Awesome Playlist" />
                </div>

                <div className="input-group">
                  <label for="playlistDesc">Description</label>
                  <textarea id="playlistDesc" placeholder="Add an optional description">Fresh local tracks and late-night vibes.</textarea>
                </div>

                <button className="save-playlist-btn" id="savePlaylistBtn">Save Playlist</button>
              </div>
            </div>
          </section>

          <section className="songs-section">
            <div className="table-header-info">
              <h2>Add Tracks to Playlist</h2>
            </div>

            <table className="song-list">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Title & Artist</th>
                  <th>Album</th>
                  <th>Time</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>

                {allTracks.map((track, index) => {
                  return (
                    <tr className="song-row">
                      <td>0{index + 1}</td>
                      <td className="track-details">
                        <img className="thumb cover-1" src={track.coverArt}/>
                        <div>
                          <p className="title">{track.title}</p>
                          <p className="artist">{track.artist}</p>
                        </div>
                      </td>
                      <td>{track.album}</td>
                      <td>{formatTime(track.duration)}</td>
                      <td><button className="add-track-btn">+ Add</button></td>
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