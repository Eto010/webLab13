var chat = ["Пойдем гулять в парк?", "Кажется, дождь собирается. Лучше пойдем в кино", "Давай, сегодня как раз вышел новый фильм.", "Встречаемся через час у кинотеатра."];
for(var i = 0; i < chat.length; i++)
{
    if(i % 2 == 0)
    {
        console.log("Вы: ", chat[i]);
    }
    else
    {
        console.log("Друг: ", chat[i]);
    }
}

var key = "кино";
for(var i = 0; i < chat.length; i++)
{
    if(chat[i].includes(key)){
    console.log(chat[i]);
    }
}