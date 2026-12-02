/**
 * @param {string[]} tokens
 * @return {number}
 */
var evalRPN = function(tokens) {
    let stack=[];
    for(let i=0;i<tokens.length;i++){
       
        if(tokens[i]=="*"||tokens[i]=="+"||tokens[i]=="-"||tokens[i]=="/"){
            let a=stack.pop();
            let b=stack.pop();
            let varr;
            if(tokens[i]=="*"){
                varr=b*a;
            }else if(tokens[i]=="-"){
                varr=b-a;
            }else if(tokens[i]=="+"){
                varr=b+a;
            }else {
                varr = Math.trunc(b / a);
            }
            stack.push(varr);
        }else{
             stack.push(Number(tokens[i]));
        }
    }
    return stack.pop();
};