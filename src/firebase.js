import { initializeApp } from 'firebase/app'
import {
  getFirestore, doc, collection, onSnapshot, setDoc, getDoc, getDocs, writeBatch,
} from 'firebase/firestore'
import {
  getAuth, signInAnonymously, signInWithEmailAndPassword, signOut, onAuthStateChanged,
} from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyAeVZ0sh-8QOqMrMCToJ6w6uRttqYKOBfc",
  authDomain: "dsj-desert.firebaseapp.com",
  projectId: "dsj-desert",
  storageBucket: "dsj-desert.firebasestorage.app",
  messagingSenderId: "875703563053",
  appId: "1:875703563053:web:26ec45e4f7a26bbff059a4"
};

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const auth = getAuth(app)

const REGS_COL = collection(db, 'registrations')              // one doc per player
const LEGACY_REGS = doc(collection(db, 'mixy_ds'), 'registrations') // old single doc (read-only, migration)
const PLAN_DOC = doc(collection(db, 'mixy_ds'), 'battleplans')

// Persisted fields per registration; `id` is the document id.
// `ownerUid` = the uid of whoever created the row (used for per-row ownership).
function pick(r) {
  return {
    name: r.name,
    power: Number(r.power) || 0,
    team: r.team,
    role: r.role ?? null,
    ts: r.ts || Date.now(),
    ownerUid: r.ownerUid ?? null,
  }
}
function sameReg(a, b) {
  return a && b
    && a.name === b.name && a.power === b.power && a.team === b.team
    && (a.role ?? null) === (b.role ?? null) && a.ts === b.ts
    && (a.ownerUid ?? null) === (b.ownerUid ?? null)
}

export const STORE = {
  onRegs(callback) {
    return onSnapshot(REGS_COL, (snap) => {
      const list = []
      snap.forEach((d) => list.push({ id: d.id, ...d.data() }))
      callback(list)
    }, () => callback([]))
  },

  // Diff prev vs next and write only the records that changed (one document each), atomically.
  applyRegChanges(prev, next) {
    const batch = writeBatch(db)
    const prevById = new Map((prev || []).map((r) => [r.id, r]))
    const nextById = new Map((next || []).map((r) => [r.id, r]))
    for (const r of next || []) {
      const before = prevById.get(r.id)
      if (!before || !sameReg(before, r)) batch.set(doc(REGS_COL, r.id), pick(r))
    }
    for (const r of prev || []) {
      if (!nextById.has(r.id)) batch.delete(doc(REGS_COL, r.id))
    }
    return batch.commit()
  },

  onPlans(callback) {
    return onSnapshot(PLAN_DOC, (snap) => {
      const data = snap.data()
      callback(data && data.plans ? data.plans : { A: null, B: null })
    }, () => callback({ A: null, B: null }))
  },
  setPlans(plans) {
    return setDoc(PLAN_DOC, { plans })
  },

  // One-time migration from the old single-document roster. Idempotent.
  // Migrated rows are unowned (ownerUid: null) — see the ownership notes.
  async migrateFromLegacy() {
    const existing = await getDocs(REGS_COL)
    if (!existing.empty) return { migrated: 0, skipped: 'collection-not-empty' }
    const snap = await getDoc(LEGACY_REGS)
    const list = snap.exists() && Array.isArray(snap.data().list) ? snap.data().list : []
    if (!list.length) return { migrated: 0, skipped: 'no-legacy-data' }
    const batch = writeBatch(db)
    list.forEach((r) => {
      const id = r.id || (Date.now().toString(36) + Math.random().toString(36).slice(2, 7))
      batch.set(doc(REGS_COL, id), pick(r))
    })
    await batch.commit()
    return { migrated: list.length }
  },
}

/* ── Auth ── */
export const AUTH = {
  ensureAnon() {
    if (auth.currentUser) return Promise.resolve(auth.currentUser)
    return signInAnonymously(auth).then((c) => c.user)
  },
  // Current session uid (anonymous or manager). Used to stamp/match row ownership.
  uid() {
    return auth.currentUser ? auth.currentUser.uid : null
  },
  signInManager(email, password) {
    return signInWithEmailAndPassword(auth, email, password)
  },
  async signOutToAnon() {
    await signOut(auth)
    await signInAnonymously(auth)
  },
  watch(callback) {
    return onAuthStateChanged(auth, async (user) => {
      if (!user) { callback({ user: null, isManager: false }); return }
      let isManager = false
      if (!user.isAnonymous) {
        try {
          const s = await getDoc(doc(db, 'managers', user.uid))
          isManager = s.exists()
        } catch { isManager = false }
      }
      callback({ user, isManager })
    })
  },
}

// One-time migration helper — run ONCE from the browser console while signed in as a
// manager:  await window.__migrate()  ->  { migrated: N }. Idempotent; safe to leave in.
if (typeof window !== 'undefined') window.__migrate = () => STORE.migrateFromLegacy()

export { auth }
