body {

  font-family: Arial, sans-serif;

  background: linear-gradient(
    135deg,
    #1e1e2f,
    #2a2a40
  );

  margin: 0;
  padding: 0;

  min-height: 100vh;
}

/* Container */

.container {

  width: 650px;

  margin: 40px auto;

  background: white;

  padding: 25px;

  border-radius: 15px;

  box-shadow:
    0 10px 25px rgba(0,0,0,0.2);

  transition: 0.3s;
}

.container:hover {

  transform: translateY(-2px);
}

/* Titre */

h1 {

  text-align: center;

  margin-bottom: 25px;

  color: #333;

  font-size: 32px;
}

/* Formulaire */

form {

  display: flex;

  gap: 10px;

  margin-bottom: 20px;
}

input {

  flex: 1;

  padding: 12px;

  border:
    1px solid #ccc;

  border-radius: 8px;

  font-size: 16px;

  transition: 0.3s;
}

input:focus {

  outline: none;

  border-color: #6c63ff;

  box-shadow:
    0 0 5px rgba(108,99,255,0.3);
}

/* Boutons */

button {

  padding: 12px 18px;

  border: none;

  border-radius: 8px;

  cursor: pointer;

  font-weight: bold;

  transition: 0.3s;
}

/* Ajouter */

form button {

  background: #6c63ff;

  color: white;
}

form button:hover {

  background: #574bdb;
}

/* Tout effacer */

#clearAll {

  background: #ff4d4d;

  color: white;

  margin-bottom: 20px;
}

#clearAll:hover {

  background: #e63c3c;
}

/* Message erreur */

#messageErreur {

  color: red;

  margin-bottom: 10px;

  font-weight: bold;
}

/* Liste */

ul {

  list-style: none;

  padding: 0;
}

li {

  padding: 15px;

  margin-bottom: 12px;

  border-radius: 10px;

  display: flex;

  justify-content: space-between;

  align-items: center;

  transition: 0.3s;

  position: relative;

  overflow: hidden;
}

li:hover {

  transform: translateX(4px);
}

/* Insuffisant */

.rouge {

  background: #ffb3b3;
}

/* Assez bien */

.orange {

  background: #ffd699;
}

/* Bien */

.vert {

  background: #b8ffb8;
}

/* Excellent */

.excellent {

  background: #7dff7d;
}

/* Actions */

.actions {

  display: flex;

  gap: 10px;
}

/* Modifier */

.modifier {

  background: orange;

  color: white;
}

.modifier:hover {

  background: #e69500;
}

/* Supprimer */

.supprimer {

  background: crimson;

  color: white;
}

.supprimer:hover {

  background: #b3002d;
}

/* Responsive */

@media (max-width: 700px) {

  .container {

    width: 90%;
  }

  form {

    flex-direction: column;
  }

  button {

    width: 100%;
  }

}

/* Stamp */

.note-stamp {

  position: absolute;

  top: 50%;
  left: 55%;

  transform:
    translate(-50%, -50%)
    rotate(-20deg);

  font-size: 42px;

  font-weight: bold;

  letter-spacing: 2px;

  text-shadow:
    2px 2px 10px rgba(0,0,0,0.2);

  mix-blend-mode: multiply;

  animation:
    stampAnim 0.8s ease;
}

/* Stamp insuffisant */

.stamp-insuffisant {

  color: #ff4d4d;
}

/* Stamp assez bien */

.stamp-assezbien {

  color: #ff9800;
}

/* Stamp bien */

.stamp-bien {

  color: #32cd32;
}

/* Stamp excellent */

.stamp-excellent {

  color: #00c853;
}

/* Animation */

@keyframes stampAnim {

  0% {

    opacity: 0;

    transform:
      translate(-50%, -50%)
      rotate(-20deg)
      scale(2);

  }

  60% {

    opacity: 1;

    transform:
      translate(-50%, -50%)
      rotate(-20deg)
      scale(1);

  }

  100% {

    opacity: 1;

    transform:
      translate(-50%, -50%)
      rotate(-20deg)
      scale(1);

  }

}

/* Modal */

.modal-overlay {

  position: fixed;

  top: 0;
  left: 0;

  width: 100%;
  height: 100%;

  background: rgba(0,0,0,0.5);

  display: none;

  justify-content: center;

  align-items: center;

  z-index: 999;
}

.modal {

  background: white;

  padding: 25px;

  border-radius: 15px;

  width: 320px;

  text-align: center;

  animation: modalAnim 0.3s ease;
}

.modal h2 {

  margin-bottom: 20px;

  color: #333;
}

.modal input {

  width: 90%;

  margin-bottom: 20px;
}

.modal-actions {

  display: flex;

  gap: 10px;

  justify-content: center;
}

#modalConfirm {

  background: #6c63ff;

  color: white;
}

#modalCancel {

  background: crimson;

  color: white;
}

@keyframes modalAnim {

  from {

    transform: scale(0.7);

    opacity: 0;
  }

  to {

    transform: scale(1);

    opacity: 1;
  }

}