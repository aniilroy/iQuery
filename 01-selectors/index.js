
$("h1").addClass("big-title margin-50");

$("h1").text("Good morning")

$("h2").click(function(){
    $("h2").css("color", "purple");
})
$("button").click(function(){
    $("h1").css("color", "white");
});

$("input").keypress(function(event){
    console.log(event.key);
});

$("document").keypress(function(event){

    $("h3").text(event.key);
});

$("h3").on("mouseover", function(){

    $("h3").css("color", "purple");
});

$("h3").before("<button>jQuery button</button>");


$("h4").on("mouseover", function(){
    $("h4").hide();
});

$("h5").on("click", function(){
    $("h5").slideUp();
});