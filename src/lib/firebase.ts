import { initializeApp } from 'firebase/app'
import { initializeAuth } from 'firebase/auth'
import { getDatabase } from 'firebase/database'
import { persistence } from './authPersistence'

const firebaseConfig = {
  apiKey: 'AIzaSyDA3_ZgE-ts6inB0D-4yyoqHCoEbDXehMw',
  authDomain: 'iwamad-chat-cad57.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-cad57-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-cad57',
  storageBucket: 'iwamad-chat-cad57.firebasestorage.app',
  messagingSenderId: '69695093030',
  appId: '1:69695093030:web:6a4ee4421c7c9a7e28a9e7',
}

export const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)
export const auth = initializeAuth(app, { persistence })
