// push the largest number to the end of the array

function bubbleSort(arr) {
    console.log(arr.sort((a, b) => a - b))
    for (let i = 0; i < arr.length; i++) {
        for (let j = 1; j < arr.length; j++) {
            if (arr[j] < arr[j - 1]) {
                // please remember to create a temporary variable to store the value of arr[j] before swapping otherwise you will lose the value of arr[j] when you assign arr[j - 1] to it
                const temp = arr[j]
                arr[j] = arr[j - 1]
                arr[j - 1] = temp
            }
        }
    }
    return arr
}

