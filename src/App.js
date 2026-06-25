import { useState, useEffect } from "react"
import { supabase } from "./supabase"

function App() {
  const [lavaderos, setLavaderos] = useState([])
  const [seleccionado, setSeleccionado] = useState(null)
  const [reservando, setReservando] = useState(false)
  const [reservaConfirmada, setReservaConfirmada] = useState(false)

  useEffect(() => {
    async function cargarLavaderos() {
      const { data } = await supabase.from("lavaderos").select("*")
      console.log(data)
      setLavaderos(data)
    }
    cargarLavaderos()
  }, [])

  function confirmarReserva() {
    setReservando(false)
    setSeleccionado(null)
    setReservaConfirmada(true)
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ color: "#1D9E75" }}>WashApp</h1>
      <p style={{ color: "#888" }}>Encontrá el mejor lavadero cerca de vos</p>

      {reservaConfirmada && (
        <div style={{
          background: "#E1F5EE",
          border: "1px solid #1D9E75",
          borderRadius: "10px",
          padding: "15px",
          marginBottom: "15px"
        }}>
          <p style={{ color: "#1D9E75", fontWeight: "bold" }}>✓ ¡Reserva confirmada!</p>
          <p style={{ color: "#555" }}>Te esperamos. Llevá tu vehículo en el horario acordado.</p>
          <button
            onClick={() => setReservaConfirmada(false)}
            style={{ background: "#1D9E75", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 16px", cursor: "pointer" }}
          >
            Hacer otra reserva
          </button>
        </div>
      )}

      {lavaderos.map((lavadero, i) => (
        <div key={i} style={{
          background: "#fff",
          border: "1px solid #e8e8e8",
          borderRadius: "10px",
          padding: "15px",
          marginBottom: "10px"
        }}>
          <h2 style={{ margin: 0 }}>{lavadero.nombre}</h2>
          <p>⭐ {lavadero.calificacion}</p>
          <p>Precio: Gs. {lavadero.precio}</p>
          <p style={{ color: lavadero.abierto ? "#1D9E75" : "#E24B4A" }}>
            {lavadero.abierto ? "✓ Abierto" : "✗ Cerrado"}
          </p>
          <button
            onClick={() => setSeleccionado(lavadero)}
            style={{ background: "#1D9E75", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 16px", cursor: "pointer" }}
          >
            Ver detalle
          </button>
        </div>
      ))}

      {seleccionado && !reservando && (
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0,
          background: "#fff", border: "1px solid #e8e8e8",
          borderRadius: "20px 20px 0 0", padding: "24px"
        }}>
          <h2>{seleccionado.nombre}</h2>
          <p>⭐ {seleccionado.calificacion}</p>
          <p>Precio: Gs. {seleccionado.precio}</p>
          {seleccionado.abierto ? (
            <button
              onClick={() => setReservando(true)}
              style={{ background: "#1D9E75", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", marginRight: "10px" }}
            >
              Reservar
            </button>
          ) : (
            <p style={{ color: "#E24B4A" }}>No disponible</p>
          )}
          <button
            onClick={() => setSeleccionado(null)}
            style={{ background: "#f1f1f1", border: "none", borderRadius: "8px", padding: "8px 16px", cursor: "pointer" }}
          >
            Cerrar
          </button>
        </div>
      )}

      {reservando && (
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0,
          background: "#fff", border: "1px solid #e8e8e8",
          borderRadius: "20px 20px 0 0", padding: "24px"
        }}>
          <h2>Confirmar reserva</h2>
          <p>Lavadero: <strong>{seleccionado.nombre}</strong></p>
          <p>Precio: <strong>Gs. {seleccionado.precio}</strong></p>
          <p>Pago: <strong>Efectivo al retirar</strong></p>
          <button
            onClick={confirmarReserva}
            style={{ background: "#1D9E75", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", marginRight: "10px" }}
          >
            Confirmar
          </button>
          <button
            onClick={() => setReservando(false)}
            style={{ background: "#f1f1f1", border: "none", borderRadius: "8px", padding: "8px 16px", cursor: "pointer" }}
          >
            Volver
          </button>
        </div>
      )}
    </div>
  )
}

export default App