for(let i=0;i<10;i++){
    if(i>=5){
        break;
    }
    console.log(i)
}
console.log("break execute ");

for(let i=1;i<30;i++){
    if(i%10===0){
        break;
    }
    console.log(i)
}
console.log("break execute ");

for(let i=1;i<=30;i++){
    if(i%5!==0){ // jodi sotti hoy tahole niche na jeye abar ager postion jao and excute koro atai continue ,1 ke 5 dara module korle remainder 1 thake,2 ke korle 2 thake  tai agula 0 soman na tai so condition true, next line a jabe na  and print korbe na, but 5,10 ke module kore 0 remainder thake so this is false condition  tai next line jabe and print korbe.
        continue;
    }
    console.log(i)
}