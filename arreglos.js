let edadesIzquierda = []
let edadesDerecha = []

function recuperarInt(idComponente) {
    let valorCaja = recuperaraTexto(idComponente);
    let valorEntero = parseInt(valorCaja);
    return valorEntero;
}

function agregarEdad(){
    let edad=recuperarInt("txtEdad")
    edadesIzquierda.push (edad);
    pintarArregloIzquierda(edadesIzquierda)

}

pintarArregloIzquierda = function (arreglo){
    let cmpTabla = document.getElementById("tablaIzquierda");
    let numeros 
    let contenidoTabla= "<tbody>";
    for (let i = 0 ; i<arreglo.length;i++){
        numeros= arreglo[i]
        contenidoTabla += "<tr>"
        contenidoTabla += "<td>"+numeros+"</td>"
        contenidoTabla += "<td><button class='btn-eliminar'onclick='eliminarIzquierdo("+i+")'>Eliminar</button></td>"
        contenidoTabla += "<td><button class='btn-mover' onclick='moverHaciaDerecha("+i+")'>➜</button></td>"
        contenidoTabla += "</tr>"
    }
    contenidoTabla += "</tbody>"
    cmpTabla.innerHTML = contenidoTabla;
}

function eliminarIzquierdo (indice){
    edadesIzquierda.splice(indice,1)
    pintarArregloIzquierda(edadesIzquierda)
}

function pintarArregloDerecha (arreglo){
    let cmpTabla = document.getElementById("tablaDerecha");
    let numeros 
    let contenidoTabla = "<tbody>";
    for (let i = 0 ; i<arreglo.length;i++){
        numeros= arreglo[i]
        contenidoTabla += "<tr>"
        contenidoTabla += "<td><button class='btn-mover' onclick='moverHaciaIzquierda("+i+")'>⬅</button></td>"
        contenidoTabla += "<td>"+numeros+"</td>"
        contenidoTabla += "<td><button class='btn-eliminar'onclick='eliminarDerecho("+i+")'>Eliminar</button></td>"
        contenidoTabla += "</tr>"
    }
    contenidoTabla += "</tbody>"
    cmpTabla.innerHTML = contenidoTabla;
}

function eliminarDerecho(indice){
    edadesDerecha.splice(indice,1)
    pintarArregloDerecha(edadesDerecha)
}

function moverHaciaDerecha(indice){
    let valor = edadesIzquierda[indice]
    edadesDerecha.push(valor)
    edadesIzquierda.splice(indice,1)
    pintarArregloDerecha(edadesDerecha)
    pintarArregloIzquierda(edadesIzquierda)
}

function moverHaciaIzquierda (indice){
    let valor = edadesDerecha[indice]
    edadesIzquierda.push(valor)
    edadesDerecha.splice(indice,1)
    pintarArregloDerecha(edadesDerecha)
    pintarArregloIzquierda(edadesIzquierda)
}