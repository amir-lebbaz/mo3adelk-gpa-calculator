document.getElementById("button").addEventListener("click", function () {
    function validateScore(value) {
        let num = parseFloat(value);
        if (isNaN(num)) return 0; 
        return Math.max(0, Math.min(20, num)); 
    }

    let exameAl = validateScore(document.getElementById("Exame.al").value);
    let tdAl = validateScore(document.getElementById("td al").value);
    let tpAl = validateScore(document.getElementById("tp al").value);

    let exameSm = validateScore(document.getElementById("exame sm").value);
    let tdSm = validateScore(document.getElementById("td sm").value);

    let exameAna = validateScore(document.getElementById("exame ana").value);
    let tdAna = validateScore(document.getElementById("td ana").value);

    let exameAlgb = validateScore(document.getElementById("exame algb").value);
    let tdAlgb = validateScore(document.getElementById("td algb").value);

    let exameTec = validateScore(document.getElementById("exame tec").value);
    let exameElec = validateScore(document.getElementById("exame elec").value);

    let exameSe = validateScore(document.getElementById("exame se").value);
    let tpSe = validateScore(document.getElementById("tp se").value);

    let Nalgo = ((exameAl * 0.6) + (tpAl * 0.2) + (tdAl * 0.2)) * 5;
    let Nsm = ((exameSm * 0.6) + (tdSm * 0.4)) * 4;
    let Nalgebre = ((exameAlgb * 0.6) + (tdAlgb * 0.4)) * 3;
    let Nse = ((exameSe * 0.6) + (tpSe * 0.4)) * 3;
    let Nanalyse = ((exameAna * 0.6) + (tdAna * 0.4)) * 3;

    let totalPoints = Nalgo + Nsm + Nalgebre + Nse + Nanalyse + exameTec + exameElec;
    let totalCoefficient = 20;
    let moyenne = totalPoints / totalCoefficient;

    let fo9 = document.getElementById("fo9");
    let t7t = document.getElementById("t7t");
    let outputElement = fo9.querySelector("p");

    outputElement.textContent = moyenne.toFixed(2);

   
    if (moyenne >= 10) {
        outputElement.style.color = "green";
        fo9.style.display = "flex"; // ✅ إظهار النتيجة الناجحة
        t7t.style.display = "none"; // ❌ إخفاء النتيجة الراسبة
    } else {
        outputElement.style.color = "red";
        t7t.querySelector("p").textContent = moyenne.toFixed(2);
        t7t.style.display = "flex"; // ✅ إظهار النتيجة الراسبة
        fo9.style.display = "none"; // ❌ إخفاء النتيجة الناجحة
    }
});
