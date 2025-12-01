import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:9001/workintech/burgers';

function App() {
  const [burgers, setBurgers] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  // Tüm burgerleri getir
  const getAllBurgers = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setBurgers(data);
    } catch (error) {
      console.error('Hata:', error);
    }
  };

  // Sayfa yüklendiğinde burgerleri getir
  useEffect(() => {
    getAllBurgers();
  }, []);

  // Yeni burger ekle
  const addBurger = async (e) => {
    e.preventDefault();

    const burger = {
      name: name,
      price: parseFloat(price),
      isVegan: false,
      breadType: 'BURGER',
      contents: 'Beef, Cheese',
    };

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(burger),
      });
      const data = await response.json();
      console.log('Eklendi:', data);
      getAllBurgers(); // Listeyi güncelle
      setName('');
      setPrice('');
    } catch (error) {
      console.error('Hata:', error);
    }
  };

  // Burger sil
  const deleteBurger = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      getAllBurgers(); // Listeyi güncelle
    } catch (error) {
      console.error('Hata:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>🍔 Burger Yönetimi</h1>

      {/* Burger Ekleme Formu */}
      <form onSubmit={addBurger} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Burger adı"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <input
          type="number"
          placeholder="Fiyat"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <button type="submit" style={{ padding: '5px 15px' }}>
          Ekle
        </button>
      </form>

      {/* Burger Listesi */}
      <h2>Burger Listesi</h2>
      {burgers.length === 0 ? (
        <p>Henüz burger yok.</p>
      ) : (
        <ul>
          {burgers.map((burger) => (
            <li key={burger.id} style={{ marginBottom: '10px' }}>
              <strong>{burger.name}</strong> - {burger.price} TL
              <button
                onClick={() => deleteBurger(burger.id)}
                style={{ marginLeft: '10px', color: 'red' }}
              >
                Sil
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
