import { pool } from "./conn.js"
export async function getUsuarios() {
  try {
    const [rows] = await pool.query('SELECT * FROM personas')
    return rows
  } catch (err) {
    console.error('Error en la consulta:', err)
    return undefined
  }
}