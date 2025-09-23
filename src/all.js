// Algoritmos de Ordenamiento

console.log("Algoritmos de Ordenamiento");


// Bubble Sort
function bubbleSort(arr) {
    let n = arr.length;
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

// Merge Sort
/*function mergeSort(array) {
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
    return result.concat(left.slice(i)).concat(right.slice(j));
}*/

// Merge Sort con recursividad (correcion)
function mergeSort(array, left = 0, right = array.length - 1) {
    if (left >= right) {  //1
        return; //1
    }

    let mid = Math.floor((left + right) / 2);

    // Recursión sobre la mitad izquierda y derecha
    mergeSort(array, left, mid);  //n/2   log2 n
    mergeSort(array, mid + 1, right); //n/2  log2 n

    // Merge
    let temp = [];
    let i = left, j = mid + 1;  

    while (i <= mid && j <= right) {       // n
        if (array[i] <= array[j]) {  // 1
            temp.push(array[i++]);  // 1
        } else {
            temp.push(array[j++]); //1
        }
    }

    // Copiar lo que quedó de la izquierda
    while (i <= mid) {         // n
        temp.push(array[i++]); //1
    }

    // Copiar lo que quedó de la derecha
    while (j <= right) { // n
        temp.push(array[j++]); //1
    }

    // Copiar de regreso al arreglo original
    for (let k = 0; k < temp.length; k++) { //n
        array[left + k] = temp[k]; //1
    }

    return array;
}


// Quick Sort
/*function quickSort(array, low = 0, high = array.length - 1) {
    if (low < high) {
        let pi = partition(array, low, high);
        quickSort(array, low, pi - 1);
        quickSort(array, pi + 1, high);
    }
    return array;
}

function partition(array, low, high) {
    let pivot = array[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
        if (array[j] < pivot) {
            i++;
            let temp = array[i];
            array[i] = array[j];
            array[j] = temp;
        }
    }

    let swapTemp = array[i + 1];
    array[i + 1] = array[high];
    array[high] = swapTemp;

    return i + 1;
}*/

// Quick Sort en una sola funcion
function quickSort(array, low = 0, high = array.length - 1) {
    if (low < high) { //1
        // Partición dentro de la misma función   //3
        let pivot = array[high]; //1
        let i = low - 1; //1

        for (let j = low; j < high; j++) {   // n
            if (array[j] < pivot) { // 1
                i++; // 1
                [array[i], array[j]] = [array[j], array[i]]; // swap //1
            }
        }

        [array[i + 1], array[high]] = [array[high], array[i + 1]]; // swap final
        let pi = i + 1;

        // Recursividad sobre las sublistas
        quickSort(array, low, pi - 1);  // n/2   log2 n
        quickSort(array, pi + 1, high); // n/2   log2 n


        //3 + 3n + 2log 2 n = 2 log2 n + 3n + 3 = O(n log n)
    }
    return array;
}



// Función para generar números aleatorios

function generarArrayAleatorio(cantidad, min = -200000, max = 200000) {
    let arr = [];
    for (let i = 0; i < cantidad; i++) {
        arr.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return arr;
}


// Función para medir tiempo en tics (nanosegundos)

function medirTiempo(algoritmo, array, nombre) {
    let inicio = process.hrtime.bigint();
    let resultado = algoritmo([...array]);
    let fin = process.hrtime.bigint();
    let duracion = fin - inicio; // en nanosegundos (tics)
    console.log(`${nombre} tardó: ${duracion} tics`);
    return resultado;
}

// Ejecución

let cantidad = 1000; // 👈 aquí eliges la cantidad
let testArray = generarArrayAleatorio(cantidad);

//console.log("Array original:", testArray);

let bubbleResult = medirTiempo(bubbleSort, testArray, "Bubble Sort");
let mergeResult = medirTiempo(mergeSort, testArray, "Merge Sort");
let quickResult = medirTiempo(quickSort, testArray, "Quick Sort");

console.log(cantidad);
/*console.log("Bubble Sort:", bubbleResult);
console.log("Merge Sort:", mergeResult);
console.log("Quick Sort:", quickResult);
*/