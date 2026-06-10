function addNode()
{
    var content=document.getElementById("textcontent").value;
    var position=document.getElementById("position").value;
    var newMode=document.createElement("li");
    newMode.innerText=content
    var items = list.getElementsByTagName("li");
    if (position !== "" && position >= 0 && position < items.length) 
    {
        list.insertBefore(newNode, items[pos]);
    } else {
        list.appendChild(newNode);
    }
}

function removeNode()
{
    var position=document.getElementById("positionRemove").value;
    var list=document.getElementById("myList");
    var items = list.getElementsByTagName("li");
    if (position !== "" && position >= 0 && position < items.length) 
    {
        list.removeChild(items[position])
    } else {
        alert("Vị trí ko hợp lệ")
    }

}

function modifyNode()
{
    var NewContent=document.getElementById("textNewcontent").value;
    var position =document.getElementById("positionModify").value;
    var list = document.getElementById("myList");
    var items = list.getElementsByTagName("li");
}
    if (position !== "" && position >= 0 && position < items.length) 
        {
        var newNode = document.createElement("li");
        newNode.innerText = newContent;
        list.replaceChild(newNode, items[pos]);
    } else {
        alert("Vị trí không hợp lệ");
    }



