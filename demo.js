function ConvertCmToInches(){
    var cm = document.getElementById("lncm").value;
    var inches = cm*0.393701;
    alert(cm + " centimeters is equal to " + inches + " inches.");
}
function ConvertCelsiusToFarenheit(){
    var celsius = document.getElementById("cel").value;
    var farenheit =  (celsius * 9/5) + 32;
    alert(celsius + "celsius is equal to " +farenheit + "farenheit")
}