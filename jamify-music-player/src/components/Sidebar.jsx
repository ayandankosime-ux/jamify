import { Link } from 'react-router'
import './Sidebar.css'

export function Sidebar({ setPlaylistPageIndex, playlistTitle, userPlaylists }) {

  return (
    <>
      <aside className="sidebar">
        <div className="logo">
          <h2>.Jamify</h2>
        </div>

        <nav className="nav-section">
          <ul>
            <li><Link to="/">Library</Link></li>
            <li><Link to="/albums">Albums</Link></li>
            <li><Link to="/artists">Artists</Link></li>
            <li><Link to="/liked-songs">Liked Songs</Link></li>
          </ul>
        </nav>

        <div className="nav-section">
          <p className="menu-label">PLAYLISTS</p>
          <ul>
            <li><Link to="/local-files">Local Files</Link></li>
            <li><Link to="/new-playlists" className="add-btn">+ New Playlist</Link></li>
            {playlistTitle.map((playlist) => {
              function handleClick() {
              const originalIndex = userPlaylists.findIndex(p => p.playlistId === playlist.playlistId);

                setPlaylistPageIndex(originalIndex);
              }

              return (
                <li key={playlist.playlistId}><Link to="/playlist" onClick={handleClick} >{playlist.playlistTitle}</Link></li>
              )
            })}

          </ul>
        </div>
      </aside>
    </>
  )
}