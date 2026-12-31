export function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}

export function binarySearch(sortedArr, target) {
    let left = 0;
    let right = sortedArr.length - 1;
    while (left <= right) {
        const mid = left + ((right - left) >> 1);
        if (sortedArr[mid] === target) return mid;
        if (sortedArr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

export function interpolationSearch(sortedArr, target) {
    let low = 0;
    let high = sortedArr.length - 1;
    while (low <= high && target >= sortedArr[low] && target <= sortedArr[high]) {
        if (sortedArr[low] === sortedArr[high]) return sortedArr[low] === target ? low : -1;
        const pos = low + Math.floor(((target - sortedArr[low]) * (high - low)) / (sortedArr[high] - sortedArr[low]));
        if (sortedArr[pos] === target) return pos;
        if (sortedArr[pos] < target) low = pos + 1;
        else high = pos - 1;
    }
    return -1;
}
