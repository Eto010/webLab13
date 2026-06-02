var username = "my name";
var bonusBalance = 1000;
console.log(username);
console.log(bonusBalance);
for(var i = 0; i < 7; i++)
{
    if(i % 2 == 0){
        bonusBalance += 50;
        bonusBalance -= 3;
    }
    else
    {
        bonusBalance -= 3;
    }
}
console.log(bonusBalance);