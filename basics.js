let numbers=[20,35,45,29,98];
let max=numbers[0];
for(let i=0;i<numbers.length;i++)
{
    if(numbers[i]>max)
    {
        max=numbers[i];
    }
}
console.log("the maximum number"+max);
