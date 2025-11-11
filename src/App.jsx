import React from 'react'
import SimpleCard from './SimpleCard'
// import Home from './Home'
// import Card from './Card'
// import NavBar from './Components/NavBar'
// import Hero from './Components/Hero'

const App = () => {
  return (
    <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#fafafa",
      }}>
      {/* <Home /> */}
      {/* <Card image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" title="Beautiful House" description="A stunning modern house located in the heart of the city." /> */}
 
      {/* <NavBar />
      <Hero /> */}
       <SimpleCard  image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"  title="3 Bedroom Modern House"  description="This is a modern house located in Spintex"
      />
    </div>
  )
}

export default App
