function calcularSoma(){

    var valor1 = document.getElementById("numero1").value
    var valor2= document.getElementById("numero2").value
    var resultado = document.getElementById("resultado")

    if(valor1 == "" || valor2 == ""){
        resultado.innerHTML = "Digite os dois números"
    } else{
        valor1 = Number(valor1)
        valor2 = Number(valor2)

        if(valor1 > 10 || valor2 > 10){
            resultado.innerHTML = "Digite números menores ou iguais a 10"
        }
        else{
            var soma = valor1 + valor2
            resultado.innerHTML = "Resultado: " + soma
        }
    }
}