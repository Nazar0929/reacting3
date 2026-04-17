import { useState } from 'react'
import user from "./user.json"
import Profile from './components/Profile';


import './App.css'

function App() {
  return (
    <div>
      <Profile
        username={user.username}
        tag={user.tag}
        location={user.location}
        avatar={user.avatar}
        stats={user.stats}
      />
    </div>
  );
}


export default App
