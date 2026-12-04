import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'

const firebaseConfig = {
  apiKey: '…',
  authDomain: '…',
  databaseURL: 'https://iwamad-chat-xxxxx-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: '…',
  storageBucket: '…',
  messagingSenderId: '…',
  appId: '…',
}

export const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)
