const reasons = [
"Your smile brightens my day",
"Your kindness inspires me",
"You always support me",
"You make me laugh",
"You understand me",
"You're beautiful",
"You're caring",
"You're honest",
"You're strong",
"You're my best friend",
"i love you infinitytimes",
"you are my everything",
"i am greatful to have you in my life",
"you are gorgeous",
"you are my sunshine",
"you are my world",
"you are my heart",
"you are my soul",
"you are my reason for my living",
"you are reason for my happiness",
"Your smile brightens my day",
"Your laugh is contagious",
"You're always there for me",
"You're caring",
"You're thoughtful",
"You're my favorite person",
"you are my love",
"you are my life",
"you are my happiness",
"finally i love you so much"
];

const container = document.getElementById("reasons-container");

reasons.forEach((reason,index)=>{
    const card=document.createElement("div");
    card.classList.add("card");

    card.innerHTML=`
    <h3>${index+1}. ${reason}</h3>
    `;

    container.appendChild(card);
    const startDate = new Date("2024-01-01");

const today = new Date();

const diff =
Math.floor(
(today - startDate)/(1000*60*60*24)
);

document.getElementById("days").innerHTML =
"We have been together for " + diff + " days ❤️";
setInterval(()=>{
    const heart=document.createElement("div");

    heart.innerHTML="❤️";
    heart.classList.add("heart");

    heart.style.left=Math.random()*100+"vw";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },5000);

},500);
});
