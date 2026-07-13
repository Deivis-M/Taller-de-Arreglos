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

}