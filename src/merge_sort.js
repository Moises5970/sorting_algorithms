// Merge Sort Algorithm

console.log("Merge Sort Algorithm");


function mergeSort(array) {
    if (array.length <= 1) {
        return array;
    }

    let mid = Math.floor(array.length / 2);
    let left = array.slice(0, mid);
    let right = array.slice(mid);

    return merge(mergeSort(left), mergeSort(right));
}

function merge(left, right) {
    let result = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }

    // Agregar los elementos restantes
    return result.concat(left.slice(i)).concat(right.slice(j));
}

// Array de prueba
let testArray = [64, 34, 25, 12, 22, 11, 90,100,903,-1,0,-50];

// Visualizar resultado en terminal
console.log("Merge Sort:", mergeSort([...testArray]));