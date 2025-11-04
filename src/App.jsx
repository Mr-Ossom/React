import React from 'react'
import Home from './Home'
import Card from './Card'

const App = () => {
  return (
    <div>
      <Home />
      <Card image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" title="Beautiful House" description="A stunning modern house located in the heart of the city." />

      <Card image="https://images.unsplash.com/photo-1505691938895-1758d7feb511" title="Mountain Escape" description="Enjoy breathtaking views and peaceful surroundings in this cabin." />
      
      <Card image="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267" title="Tech Workspace" description="A minimal, comfortable workspace setup for productivity." />
    </div>
  )
}

export default App
