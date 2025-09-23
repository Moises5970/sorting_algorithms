// Bubble Sort Algorithm
console.log("Bubble Sort Algorithm");

function bubbleSort(arr) {
    let n = arr.length;  // aquí debe ser la longitud, no el array
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}

// Array de prueba
let testArray = [64, 34, 25, 12, 22, 11, 90,100,903,-1,0,-50];

// Visualizar resultado en terminal
console.log("Bubble Sort:", bubbleSort([...testArray]));
