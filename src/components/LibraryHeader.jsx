import React from 'react'
import { Link } from 'react-router-dom'

function LibraryHeader() {
  return (
    <div>
      <nav>
        <Link to="/main" style={{ paddingRight: "10px" }}>DASHBOARD</Link>
        <Link to="/" style={{ paddingRight: "10px" }}>LOGIN</Link>
        <Link to="/offices" style={{ paddingRight: "10px" }}>OFFICES</Link>
        <Link to="/office-list" style={{ paddingRight: "10px" }}>ALL OFFICES</Link>
        
    </nav>
        {/* <div>
            <h1>This is the Library management system for students</h1>
        </div> */}
    </div>
  );
}

export default LibraryHeader
