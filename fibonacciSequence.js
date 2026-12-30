export function fibSequence(num){

    const fibArray = [];
    let prevNum1 = 0;
    let prevNum2 = 1;
    let lastNum = 0;

    if(num < 0) num = 0;
    for(let i = 0; i < num; i++){
        fibArray.push(lastNum);
        prevNum1 = prevNum2;
        prevNum2 = lastNum;
        lastNum = prevNum1 + prevNum2;
        
    }
    return fibArray
};


export function fibSequenceRec(num){
    if(num <= 0) return 0;
    if(num === 1) return [0];
    if(num === 2) return [0, 1];
    
    const fibSequence = fibSequenceRec(num - 1);
    const nextNum = fibSequence[fibSequence.length - 1] + fibSequence[fibSequence.length - 2]
    fibSequence.push(nextNum)
    return fibSequence;
}