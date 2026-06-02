import { initializeApp } from 'firebase/app'
import { getFirestore, doc, collection, onSnapshot, setDoc } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyBMjTGEV06gpKNpGEL5_lNpjHYTkmtz4tw",
  authDomain: "mixy-dsb.firebaseapp.com",
  projectId: "mixy-dsb",
  storageBucket: "mixy-dsb.firebasestorage.app",
  messagingSenderId: "981833318328",
  appId: "1:981833318328:web:196cb4718c73de19e2d94d"
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

const REG_DOC = doc(collection(db, 'mixy_ds'), 'registrations')
const PLAN_DOC = doc(collection(db, 'mixy_ds'), 'battleplans')

export const STORE = {
  onRegs(callback) {
    return onSnapshot(REG_DOC, (snap) => {
      const data = snap.data()
      callback(data && Array.isArray(data.list) ? data.list : [])
    }, () => callback([]))
  },
  onPlans(callback) {
    return onSnapshot(PLAN_DOC, (snap) => {
      const data = snap.data()
      callback(data && data.plans ? data.plans : { A: null, B: null })
    }, () => callback({ A: null, B: null }))
  },
  setRegs(list) {
    return setDoc(REG_DOC, { list })
  },
  setPlans(plans) {
    return setDoc(PLAN_DOC, { plans })
  },
}
