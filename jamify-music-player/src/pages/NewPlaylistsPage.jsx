import { useState, useRef } from 'react';
import { allTracks } from '../data/music';
import formatTime from '../utils/formatTime';
import './NewPlaylistsPage.css'

export function NewPlaylistsPage({ userPlaylists, setUserPlaylists, setPlaylistTitle }) {
  const [name, setName] = useState('');
  const [playlistDescription, setPlaylistDescription] = useState('');
  const [trackIdList, setTrackIdList] = useState([]);
  const [playlistCoverArt, setPlaylistCoverArt] = useState('images/image-playlist-3.jpeg');
  const imageRef = useRef(null);

  function handleNewPlaylistCreation() {
    if (!name.trim()) return;

    const newPlaylistObject = {
      playlistId: crypto.randomUUID(),
      playlistTitle: name.trim(),
      description: playlistDescription.trim(),
      coverArt: playlistCoverArt,
      trackIds: [...new Set(trackIdList)]
    }

    setUserPlaylists((prev) => [...prev, newPlaylistObject]);
    setPlaylistTitle(userPlaylists);

    console.log(playlistCoverArt);
  }

  function handleFileChange(event) {
    const file = event.target.files[0];

    const objectURL = URL.createObjectURL(file);
    setPlaylistCoverArt(objectURL);
  }

  function handleDivClick() {
    imageRef.current?.click();
  }

  return (
    <>

      <main className="main-content">

        <header className="top-header">
          <h1>Create Playlist</h1>
        </header>

        <section className="create-playlist-section">
          <div className="playlist-form-card">
            <div
              className="playlist-cover-uploader"
              id="coverUploader"
              title="Click to change cover"
              onClick={handleDivClick}
            >


              <img
                src={playlistCoverArt}
                alt="playlist cover art"
                className="new-playlist-hero-cover"
              />
              <span>🎵</span>
              <p>Upload Cover</p>
            </div>

            <input
              id='uploadedFile'
              type="file"
              onChange={handleFileChange}
              accept='image/*'
              style={{ display: 'none' }}
              ref={imageRef}
            />

            <div className="playlist-inputs">
              <div className="input-group">
                <label for="playlistName">Playlist Name</label>
                <input
                  type="text"
                  id="playlistName"
                  placeholder="My Awesome Playlist"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label for="playlistDesc">Description</label>
                <textarea
                  id="playlistDesc"
                  placeholder="Add an optional description"
                  value={playlistDescription}
                  onInput={(e) => setPlaylistDescription(e.target.value)}

                ></textarea>
              </div>

              <button
                className="save-playlist-btn"
                id="savePlaylistBtn"
                onClick={handleNewPlaylistCreation}
              >Save Playlist</button>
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
                //const [isAdded, setIsAdded] = useState(false)
                function handleAddToPlaylistButton() {
                  //trackIdList.filter(t => t.trackIdList !== track.trackId);
                  setTrackIdList(prev => ([...prev, track.trackId]));

                  console.log(trackIdList);
                }

                let isAdded = false;

                function handleAddSongIndicator() {
                  if (isAdded) {
                    isAdded = false;

                  } else {
                    isAdded = true;

                  }
                }

                function handleNewPlaylist() {
                  handleAddToPlaylistButton();
                  handleAddSongIndicator();
                }

                return (
                  <tr className="song-row" key={track.trackId}>
                    <td>0{index + 1}</td>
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
                      <button
                        className="add-track-btn"
                        onClick={handleNewPlaylist}
                      >{isAdded === true ? 'Added' : 'Add'}</button>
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