temp = Number(prompt("Informe a temperatura atual: "))

if (temp >= 0 && temp < 15){
    alert(`Sua temperatura é ${temp} e está frio`)
} else if(temp >= 15 && temp <= 25){
    alert(`Sua temperatura é ${temp} e está agradável`)
} else if(temp >= 26 && temp <= 35){
    alert(`Sua temperatura é ${temp} e está quente`)
} else if(temp > 35  && temp < 60){
    alert(`Sua temperatura é ${temp} e está muito quente`)
} else {
    alert("Temperatura inválida")
}   