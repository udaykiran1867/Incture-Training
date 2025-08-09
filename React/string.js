// let s = "pwwkew       ";
// function Counter(s) {
//     let n = s.length;
//     let maxLen = 0;

//     for (let i = 0; i < n; i++) {
//         let seen = new Set();
//         let currentLen = 0;
//         for (let j = i; j < n; j++) {
//         if (seen.has(s[j])) {
//            break; 
//             } else {
//                 seen.add(s[j]);
//                 currentLen++;
//                 maxLen = Math.max(maxLen, currentLen);
//             }
//         }
//     }

//     return maxLen;
// }
// console.log(Counter(s))


function shortestPalindrome(s) {
    let temp = s;
    let rev = temp.split('').reverse().join('');
    if (rev === s) {
        return rev;
    } 
    else {
        let n = s.length;
        for (let i = 0; i < n; i++) {
            let v = rev.slice(0, i + 1) + s;
            if (v === v.split('').reverse().join('')) {
                return v;
            }
        }
    }
}
console.log(shortestPalindrome("aacecaaa")); 
