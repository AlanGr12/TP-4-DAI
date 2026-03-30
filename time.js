
function horaActual(){
    const horaTotal = new Date()
    let hora = String(horaTotal.getHours()).padStart(2,'0')
    let minutos = String(horaTotal.getMinutes()).padStart(2,'0')
    let segundos = String(horaTotal.getSeconds()).padStart(2,'0')


     return `La hora actual es ${hora}:${minutos}:${segundos}`

}   

function fechaAct(){
    const diaAct = new Date()
    let fecha = diaAct.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

    return fecha
}

// falta juntar en un string las dos funciones y enviarlas

export {horaActual,fechaAct}



