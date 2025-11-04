import React from 'react';

const Card = () => {
  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    minHeight: '100vh',
    backgroundColor: '#f2f2f2',
    padding: '20px',
  };

  const cardStyle = {
    width: '280px',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
    textAlign: 'center',
  };

  const buttonStyle = {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '10px 16px',
    borderRadius: '5px',
    cursor: 'pointer',
  };

  // Card data array
  const cards = [
    {
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
      title: 'Modern House',
      description: 'A beautiful modern house in the city.',
    },
    {
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511',
      title: 'Mountain Cabin',
      description: 'A peaceful cabin surrounded by nature.',
    },
    {
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
      title: 'Workspace',
      description: 'A clean workspace for productivity.',
    },
  ];

  return (
    <div style={containerStyle}>
      {cards.map((card, index) => (
        <div key={index} style={cardStyle}>
          <img src={card.image} alt={card.title} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />

          <div style={{ padding: '15px' }}>
            <h2 style={{ marginBottom: '10px' }}>{card.title}</h2>
            <p style={{ color: '#555', marginBottom: '15px' }}>{card.description}</p>
            <button style={buttonStyle}>Learn More</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card;
