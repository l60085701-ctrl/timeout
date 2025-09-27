window.addEventListener("scroll",function(){
    var scrollvalue = this.window.scrollY;
    var navbar = this.document.querySelector(".navbar");
    if(scrollvalue>300){
    navbar.setAttribute("class" , "navbar navbar-expand-lg navbar-dark bg-primary")
}else{
    navbar.setAttribute("class" , "navbar navbar-expand-lg navbar-light bg-danger")
}
})

 

function getData() {

  document.getElementById("demo").innerHTML = "The code finished running";

}