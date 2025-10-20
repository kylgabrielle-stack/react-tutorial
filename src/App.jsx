import './App.css'
function Profile({ name, image, profession }) {
  return (
    <div className="profile-card">
      <img src={image} alt={`${name} profile`} className="profile-image" />
      <h2>{name}</h2>
      <p>{profession}</p>
    </div>
  )
}

function App() {
  const profiles = [
    {
    name: "Ada Lovelace",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg",
    profession: "Mathematician & Computer Programmer"
  },
  {
    name: "Alan Turing",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Alan_Turing_Aged_16.jpg",
    profession: "Mathematician & Computer Scientist"
  },
  {
    name: "Grace Hopper",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/37/Grace_Hopper_and_UNIVAC.jpg",
    profession: "Rear Admiral & Computer Scientist"
  },
  {
    name: "Nikola Tesla",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d4/N.Tesla.JPG",
    profession: "Inventor & Electrical Engineer"
  },
  {
    name: "Marie Curie",
    image: "https://thvnext.bing.com/th/id/OIP.e672V9BMNuRSpydZUZiqdQHaHa?w=200&h=200&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3",
    profession: "Physicist & Chemist"
  },
  {
    name: "Leonardo da Vinci",
    image: "https://thvnext.bing.com/th/id/OIP.4wFWjwgw8YA_lAFnKzFi4AHaEK?w=289&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3",
    profession: "Polymath & Artist"
  }
  ]

  return (
    <div id="root">
      <h1>Historical Profiles Gallery</h1>
      <div className="gallery">
        {profiles.map((profile, index) => (
          <Profile
            key={index}
            name={profile.name}
            image={profile.image}
            profession={profile.profession}
          />
        ))}
      </div>
    </div>
  )
}

export default App