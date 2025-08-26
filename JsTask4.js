function createTable(){
    let rows = document.getElementsByTagName("input")[0].value;
    let columns = document.getElementsByTagName("input")[1].value;
    let Table = document.createElement("table");
    Table.setAttribute("class","table1");
    Table.setAttribute("border","3px");
    let parent = document.getElementsByTagName("body")[0];
    parent.appendChild(Table);
    for(i=0;i<rows;i++){
        let ithrow = document.createElement("tr");
        let p = document.getElementsByTagName("table");
        let p1 = p.length-1;
        let p2 = document.getElementsByTagName("table")[p1];
        p2.appendChild(ithrow);
        for(j=0;j<columns;j++){
            let ithcolumn = document.createElement("td");
            ithcolumn.innerText = "row"+(i+1)+" "+"column" + (j+1);
            let pa = document.getElementsByTagName("table")[p1][i];
            pa.appendChild(ithcolumn);
        }
    }
    let par = document.getElementsByTagName("body");
    let par1 = par.length-1;
    let par2 = document.getElementsByTagName("body")[par1];
    let Break = document.createElement("br");
    par2.appendChild(Break);
    console.log(Table);
}