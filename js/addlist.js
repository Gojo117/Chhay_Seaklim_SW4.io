function addSubject() {
  // alert(124)
  var subject = document.getElementById("Subject").value;
  if (subject == "") {
    alert("Please input  your Subject");
    return;
  } else {
    var li = document.createElement("li");
    li.textContent = subject;
    document.getElementById("listSubject").appendChild(li);
    document.getElementById("Subject").value = "";
  }
}
