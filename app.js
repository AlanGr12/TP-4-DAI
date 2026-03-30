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
    res.send(`${fechaAct()}, ${horaActual()}`)              
})

app.use((req, res) => {
    res.status(404).send('No se encontro lo que estas buscando')
})


export default app