import React, { useState } from 'react';
import './App.css';

import Hello from './components/Hello';
import User from './components/User';
import Product from './components/Product';
import UserCard from './components/UserCard';
import Profile from './components/Profile';
import VideoList from './components/VideoList';
import Counter from './components/Counter';
import LikeButton from './components/LikeButton';
import VideoListComplete from './components/VideoListComplete';
import Counter2 from './components/Counter2';
import TodoList from "./components/TodoList";
import ProductFilter from './components/ProductFilter';
import SignupForm from './components/SignupForm';
import ImageGallery from './components/ImageGallery';

function App() {
  // state pour exercice 8 (parent child)
  const [liked, setLiked] = useState(false);

  // Obj user pour ex 4 et 5
  const user = {
    name: "Sara",
    age: 25,
    country: "Maroc"
  };

  return (
      <div className="App">
        <header>
          <h1>9 Exercices React - TT4</h1>
          <p>Pierre-Sylvestre Cypré</p>
        </header>

        <main>
          {/*  Exercice 1  */}
          <section className="exercise">
            <h2>📝 Exercice 1 - Premier Composant (EASY)</h2>
            <div className="content">
              <Hello />
            </div>
          </section>

          <hr />

          {/*  Exercice 2 */}
          <section className="exercise">
            <h2>📝 Exercice 2 - Props Simples (EASY)</h2>
            <div className="content">
              <User name="Pierre-Sylvestre" />
              <User name="Mourad" />
              <User name="Alice" />
            </div>
          </section>

          <hr />

          {/* Exercice 3 */}
          <section className="exercise">
            <h2>📝 Exercice 3 - Plusieurs Props (EASY)</h2>
            <div className="content">
              <Product title="MacBook Pro" price={2499} />
              <Product title="iPhone 15" price={1199} />
              <Product title="AirPods Pro" price={329} />
            </div>
          </section>

          <hr />

          {/* Exercice 4 */}
          <section className="exercise">
            <h2>📝 Exercice 4 - Objet en Prop (MEDIUM)</h2>
            <div className="content">
              <UserCard user={user} />
            </div>
          </section>

          <hr />

          {/* Exercice 5 */}
          <section className="exercise">
            <h2>📝 Exercice 5 - Composants Enfant (MEDIUM)</h2>
            <div className="content">
              <Profile user={user} />
            </div>
          </section>

          <hr />

          {/* Exercice 6 */}
          <section className="exercise">
            <h2>📝 Exercice 6 - Liste avec .map() (MEDIUM)</h2>
            <div className="content">
              <VideoList />
            </div>
          </section>

          <hr />

          {/* Exercice 7 */}
          <section className="exercise">
            <h2>📝 Exercice 7 - useState (Compteur) (MEDIUM)</h2>
            <div className="content">
              <Counter />
            </div>
          </section>

          <hr />

          {/* Exercice 8 */}
          <section className="exercise">
            <h2>📝 Exercice 8 - Interaction Parent → Enfant (HARD)</h2>
            <div className="content">
              <p>État du like dans le parent : {liked ? "✅ Aimé" : "❌ Non aimé"}</p>
              <LikeButton
                  liked={liked}
                  onLike={() => setLiked(!liked)}
              />
            </div>
          </section>

          <hr />

          {/* Exercice 9 */}
          <section className="exercise">
            <h2>📝 Exercice 9 - Mini Projet : VideoList Complète (HARD)</h2>
            <div className="content">
              <VideoListComplete />
            </div>
          </section>

          <hr />

          {/* QUESTION 1 : Compteur amélioré */}
          <section className="exercise">
            <h2>📝 Q1 - Compteur avec Décrémentation</h2>
            <div className="content">
              <Counter2 />
            </div>
          </section>

          <hr />

          {/* QUESTION 2 : TodoList*/}
          <section className="exercise">
            <h2>📝 Q2 - Liste de Tâches</h2>
            <div className="content">
              <TodoList />
            </div>
          </section>

          <hr />

          {/* QUESTION 3 : Filtre de Produits*/}
          <section className="exercise">
            <h2>📝 Q3 - Filtre de Produits</h2>
            <div className="content">
              <ProductFilter />
            </div>
          </section>

          <hr />

          {/* ========== QUESTION 4 : Galerie d'Images ========== */}
          <section className="exercise">
            <h2>📝 Q4 - Galerie d'Images Interactives</h2>
            <div className="content">
              <ImageGallery />
            </div>
          </section>


          <hr />

          {/* ========== QUESTION 5 : Formulaire d'Inscription ========== */}
          <section className="exercise">
            <h2>📝 Q5 - Formulaire d'Inscription</h2>
            <div className="content">
              <SignupForm />
            </div>
          </section>

        </main>
      </div>
  );
}

export default App;