const numbers=[2,4,5,5,3,23,4,23,4,4];

for(const num of numbers)
{
    //console.log(num)
}

const fruits=['banana ','orange','apple','jack-fruits']
for(const x of fruits){
    if(x.includes("banana") || x.includes("apple")){
        console.log('i want to eat '+ x );
 
    }
    else{
        console.log("i wont eat fruits")
    }

}