import React from 'react';

const TestPage = () => {
  return (
    <div style={{
      padding: '30px',
      textAlign: 'center',
      backgroundColor: 'yellow',
      margin: '30px',
      border: '5px solid red',
      borderRadius: '10px'
    }}>
      <h1 style={{ color: 'blue', fontSize: '36px' }}>PAGE DE TEST</h1>
      <p style={{ fontSize: '24px' }}>Si vous voyez cette page, le routage fonctionne correctement.</p>
      
      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: 'white', borderRadius: '5px' }}>
        <p>État d'authentification :</p>
        <p>Token présent : {localStorage.getItem('token') ? 'OUI' : 'NON'}</p>
        <p>Utilisateur : {localStorage.getItem('user') ? JSON.stringify(localStorage.getItem('user')) : 'NON'}</p>
      </div>
    </div>
  );
};

export default TestPage;
