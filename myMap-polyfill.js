Array.prototype.myMap = function (callback) {
    const arr = this;
    const result = [];

    for(let i=0;i<arr.length; i++) {
        let val = callback(arr[i], i, arr);
        result.push(val)
    }

    return result;
}