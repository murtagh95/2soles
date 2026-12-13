import { useEffect, useState } from 'react'
import { firebaseApp } from './firebase.ts'
import { cargarFirestore } from './firestore.ts'
import type { DatosReserva, Reserva } from './reservas.ts'

// Todas las reservas con sus datos, en tiempo real. Solo las puede leer un admin.
export function useReservas() {
  const [reservas, setReservas] = useState<Reserva[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!firebaseApp) return
    let cancelado = false
    let desuscribir = () => {}
    cargarFirestore().then(({ db, collection, onSnapshot }) => {
      if (cancelado) return
      desuscribir = onSnapshot(
        collection(db, 'reservas'),
        (snap) => {
          setReservas(snap.docs.map((d) => ({ ...(d.data() as DatosReserva), id: d.id })))
          setError(null)
        },
        (e) => setError(e.message),
      )
    })
    return () => {
      cancelado = true
      desuscribir()
    }
  }, [])

  return { reservas, error }
}
