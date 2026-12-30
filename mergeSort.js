export function mergeSort(arr){
    // Base Case
    if(arr.length <= 1) return arr;

    // Find middle index
    const mid = Math.floor(arr.length / 2);
    const leftHalf = arr.slice(0, mid);
    const rightHalf = arr.slice(mid);


    // Recursively sort both halves, then merge them together
    const sortedLeft = mergeSort(leftHalf);
    const sortedRight = mergeSort(rightHalf);

    return merge(sortedLeft, sortedRight);

};

function merge(left, right){
    const sortedArray =[];
    let leftIndex = 0;
    let rightIndex = 0;

    // Compare Items in both arrays and push the smaller one into sorted array
    while(leftIndex < left.length && rightIndex < right.length){
        // compare left[leftIndex] and right[rightIndex]
        if(left[leftIndex] < right[rightIndex]){
            sortedArray.push(left[leftIndex])
            leftIndex++
        } else {
            sortedArray.push(right[rightIndex])
            rightIndex++
        }
    }

    // Add any leftover items from left to right into sortedArray
    while(leftIndex < left.length){
        sortedArray.push(left[leftIndex])
        leftIndex++
    };
    while(rightIndex < right.length){
        sortedArray.push(right[rightIndex])
        rightIndex++
    }


    return sortedArray

}
