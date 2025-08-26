var Cards=[
    {
        "Image":"/Images/nani.png",
        "Price":1500,
        "Brand":"Nike"
    },
    {
        "Image":"/Images/photo.png",
        "Price":2500,
        "Brand":"adidas"
    },
    {
        "Image":"/Images/nani.png",
        "Price":1000,
        "Brand":"Zudia"
    },
    {
        "Image":"/Images/nani.png",
        "Price":1500,
        "Brand":"Nike"
    }
];

var FinalCards = Cards.map((ele) =>{
    return (
        `<div class="card-section">
            <div class="image-section">
                <div class="image"><img src="${ele.Image} class=image1"></div>
            </div>
            <div class="info-section">
                <div class="brand">Brand:${ele.Price}</div>
                <div class="price">Price:${ele.Brand}</div>
            </div>
        </div>`
    )
});

console.log(FinalCards);
var parent = document.getElementsByClassName('MultiCards')[0];
parent.innerHTML=FinalCards;
// console.log(parent);

