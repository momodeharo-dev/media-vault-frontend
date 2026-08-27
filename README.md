# Media Vault - Frontend

Media Vault is a full-stack MERN application that allows users to search for movies, TV shows, and books and save them to a personal media library.

Users can create an account, log in, browse external media databases, save media items to their library, update their progress and ratings, mark favorites, write notes, and remove items.

This repository contains the React frontend for Media Vault.

## Live App

https://media-vault-jdh.netlify.app

## Backend Repository

https://github.com/momodeharo-dev/media-vault-server

## Features

- User sign up
- User login and logout
- Authentication persistence using JWT
- Protected My Library page
- Search for movies
- Search for TV shows
- Search for books
- Add media to a personal library
- View saved media
- Dynamic media details pages
- Update library status
- Add or update ratings
- Add personal notes
- Mark media as favorite
- Remove media from the library
- Responsive layout
- React Router navigation

## Media Types

Media Vault currently supports:

- Movies
- TV Shows
- Books

## External APIs

Media Vault uses:

- TMDB for movie and TV show searches
- Open Library for book searches

The frontend communicates with the Media Vault Express backend, which handles requests to these APIs.

## Technologies Used

### Frontend

- React
- Vite
- React Router
- Axios
- JavaScript
- HTML
- CSS

### Deployment

- Netlify

## Pages

### Home

Introduces the Media Vault application.

### Browse

Allows users to search for movies, TV shows, and books.

Logged-in users can add search results to their personal library.

### Sign Up

Allows new users to create an account.

### Login

Allows existing users to log in.

### My Library

Protected route available only to authenticated users.

Users can:

- View saved media
- Change status
- Add ratings
- Add notes
- Mark favorites
- Remove media

### Media Details

Uses a dynamic React Router route:

```text
/media/:mediaId

done