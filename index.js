import express from 'express'
import { leerController } from "./controllers/leer.controller.js"


const api=express();
api.use(express.json())

const port=3000;


api.get('/',(req, res)=>{
    res.send("conectadisimo")
})

api.post('/lectura', leerController)

// api.listen sempre vai por utlimo
api.listen(port, ()=>{
    console.log(`conectado a la url: http://localhost:${port}`)
}) 