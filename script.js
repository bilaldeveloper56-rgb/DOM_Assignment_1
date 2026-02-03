let heading = document.getElementById("heading");
heading.innerText = "Welcome to JavaScript";
function paratextchange() {
    let para = document.getElementsByTagName("p")[0];
    para.innerText = "Paragraph text changed!";
}
function bgcolor() {
    document.body.style.backgroundColor = "lightblue";
}
function alertshow() {
    alert("DOM is working!");
}
function showtext() {
    let input = document.getElementById("textinput");
    let inputtext = document.getElementById("inputtext");
    inputtext.innerText = input.value;
}