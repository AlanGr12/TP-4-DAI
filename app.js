import express from 'express'

import { horaActual,fechaAct } from './time.js' 

const app = express()       


app.get('/hora', (req, res) => {  
    res.send(horaActual())              
})

app.get('/', (req, res) => {  
    res.send('Hola bienvenido')              
})

app.get('/fecha-completa', (req, res) => {  
    res.send(fechaAct(), ', ',horaActual())              
})

app.listen(3000, () => {     
    console.log('Servidor corriendo')
})
