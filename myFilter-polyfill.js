Array.prototype.myFilter = function (callback) {
    const arr = Object(this);
    let result = []
    for(let i = 0; i<arr.length; i++) {
        if(callback(arr[i], i, arr)) {
            result.push(arr[i])
        }
    }
    return result;
}