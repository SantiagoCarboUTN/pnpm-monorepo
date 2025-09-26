import cors from 'cors'
import { ejemplo } from '../ejemplo/index.js'
const ACCEPTED_ORIGINS = [
  'http://localhost:8080',
  'http://localhost:1234',
  'http://localhost:3100'
  

]

export const corsMiddleware = ({acceptedOrigins = ACCEPTED_ORIGINS} = {})=> cors({   
  origin: (origin, callback) => {
    
    if (acceptedOrigins.includes(origin)) {
      return callback(null, true)
    }

    if (!origin) {
      return callback(null, true)
    }

    return callback(new Error('Not allowed by CORS'))
  }
})
export default ejemplo