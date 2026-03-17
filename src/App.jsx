import { useState } from 'react'

function ProfileCard({ name, role, location }) {
  const [likes, setLikes] = useState(0)

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px', borderRadius: '8px' }}>
      <h2>{name}</h2>
      <p>{role}</p>
      <p>{location}</p>
      <button onClick={() => setLikes(likes + 1)}>
        👍 {likes}
      </button>
    </div>
  )
}

function App() {
  return (
    <div>
      <h1>My Team</h1>
      <ProfileCard name="Sumit" role="Web Developer" location="Bangalore" />
      <ProfileCard name="Priya" role="Designer" location="Mumbai" />
      <ProfileCard name="Rahul" role="Backend Engineer" location="Delhi" />
      <ProfileCard name="Amrita" role="Product Manager" location="Pune" />
    </div>
  )
}

export default App