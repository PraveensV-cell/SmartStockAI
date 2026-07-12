const cards = [

{

title:"NIFTY 50",

value:"24,980",

change:"+1.28%",

positive:true

},

{

title:"RELIANCE",

value:"₹3,155",

change:"+0.84%",

positive:true

},

{

title:"TCS",

value:"₹4,220",

change:"-0.32%",

positive:false

},

{

title:"AI Confidence",

value:"93%",

change:"BUY",

positive:true

}

];

function MarketCards(){

return(

<div className="cards">

{

cards.map((card,index)=>(

<div className="market-card" key={index}>

<h4>{card.title}</h4>

<h2>{card.value}</h2>

<p className={card.positive?"green":"red"}>

{card.change}

</p>

</div>

))

}

</div>

)

}

export default MarketCards;