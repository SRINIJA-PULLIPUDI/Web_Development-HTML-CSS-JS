function createTable(){
    var rows = document.getElementsByTagName("input")[0].value;
    var columns = document.getElementsByTagName("input")[1].value;
    var Table = document.createElement("table");
    Table.setAttribute("class","table1");
    var parent = document.getElementsByTagName("body")[0];
    parent.appendChild(Table);
    for(let i=0;i<rows;i++){
        var ithrow = document.createElement("tr");
        var p = document.getElementsByTagName("table")[0];
        p.appendChild(ithrow);
        for(let j=0;j<columns;j++){
            var pa = document.getElementsByTagName("tr")[i];
            var ithcolumn = document.createElement("td");
            // ithcolumn.innerText = "row"+(i+1)+" "+"column" + (j+1);
            pa.appendChild(ithcolumn);
            // ithcolumn.setAttribute('class','box');
            // document.getElementsByTagName("td").style = "border:1px solid red"
        }
    }
    console.log(Table);
}