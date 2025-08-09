let s="abcabcbb"
function String(s){
    let n=s.length;
    let count=0;
    for(let i=0;i<n;i++){
        for(let j=i+1;j<n;j++){
            if(s[i]!=s[j])
            {
                count+=1
            }
            
        }
    }
    return count;
}
export default String