# 📘 TP2 React – Hooks et Interactions

## 📌 Description

Ce TP a pour objectif de maîtriser :

* Les hooks React (`useState`, `useEffect`)
* Les événements (`onClick`)
* Les formulaires contrôlés
* L’affichage dynamique

---

# 🧭 Étapes du TP

## 🔹 Étape 1 : Préparer le projet React

* Création du projet avec `create-react-app`
* Installation des dépendances
* Lancement du serveur avec `npm start`

---

## 🔹 Étape 2 : Créer un composant Compteur (useState)

### 🎯 Objectif

Créer un compteur simple.

### 🧠 Concepts utilisés

* `useState`
* Gestion d’état

![img_1.png](img_1.png)

---


## 🔹 Étape 3 : Créer MessageBouton (événement onClick)

### 🎯 Objectif

Changer un message après un clic.

![img_2.png](img_2.png)

### 🧠 Concepts utilisés

* `onClick`
* Mise à jour dynamique du state

---

## 🔹 Étape 4 : Créer un formulaire contrôlé

### 🎯 Objectif

Créer un formulaire avec :

* Prénom
* Email

### 🧠 Concepts utilisés

* `useState`
* `onChange`
* `onSubmit`

![img_3.png](img_3.png)
---

## 🔹 Étape 5 : Ajouter un compteur avec useEffect

### 🎯 Objectif

Modifier le titre du document selon le nombre de clics.

### 🧠 Concepts utilisés

* `useEffect`
* Effets secondaires
![img_4.png](img_4.png)
---

# 🧪 Exercices pratiques

## 🔸 Exercice 1 : Affichage dynamique

* Texte qui change à chaque clic
* Exemple :
  "Premier clic", "Deuxième clic", etc.

---

## 🔸 Exercice 2 : Formulaire d’inscription

* Champs :

    * Prénom
    * Email
* Affichage avec `alert`

---

## 🔸 Exercice 3 : Compteur avec effet

* Affiche le nombre de clics
* Met à jour `document.title`

![img_5.png](img_5.png)

---

## 📁 Structure du projet

```id="cb4s6g"
src/
│── App.js
│── AffichageDynamique.js
│── Compteur.js
│── CompteurEffet.js
│── Formulaire.js
│── FormulaireNom.js
│── MessageBouton.js
│── index.js
```
![img_6.png](img_6.png)

---

## ⚙️ Installation

```bash id="f5y1ml"
npm install
npm start
```

---

## 🎯 Objectifs pédagogiques

* Comprendre `useState` et `useEffect`
* Gérer les événements utilisateur
* Créer des interfaces interactives
* Manipuler les formulaires

---

## 👨‍💻 Auteur

* Abderrahmane Souaiki

---
