/*$(document).ready(function(){
    // Postavljanje početne vrednosti selektora na 0 kada se stranica učita
    $("#pitanje1, #pitanje2, #pitanje3, #pitanje4, #pitanje5").val(0);
});*/

$(document).ready(function(){
    $("#contact-submit-btn").click(function(){
        // Prikupljanje odgovora iz ankete
        var answer1 = $("#pitanje1").val();
        var answer2 = $("#pitanje2").val();
        var answer3 = $("#pitanje3").val();
        var answer4 = $("#pitanje4").val();
        var answer5 = $("#pitanje5").val();
        
        // Oboji polje sa odgovorom u zavisnosti od ocene
        colorAnswer(answer1, "#pitanje1");
        colorAnswer(answer2, "#pitanje2");
        colorAnswer(answer3, "#pitanje3");
        colorAnswer(answer4, "#pitanje4");
        colorAnswer(answer5, "#pitanje5");
    });

    // Funkcija za bojenje odgovora
    function colorAnswer(answer, questionId) {
        var $questionDiv = $(questionId);

        if(answer >= 1 && answer <= 2.5) {
            $questionDiv.css("background-color", "red");
        } else if(answer > 2.5 && answer <= 3.5) {
            $questionDiv.css("background-color", "yellow");
        } else if(answer > 3.5 && answer <= 5) {
            $questionDiv.css("background-color", "green");
        }
    }
});

$(document).ready(function(){
    $("#reset-btn").click(function(){
        // Resetovanje vrednosti svih selektora na 0
        $("#pitanje1, #pitanje2, #pitanje3, #pitanje4, #pitanje5").val(""); //mora da bude val("") sa navodnicima, da bi se pokazivala prva vrednost!
        
        // Resetovanje boje pozadine na svim selektorima
        $("#pitanje1, #pitanje2, #pitanje3, #pitanje4, #pitanje5").css("background-color", "");
    });
});
