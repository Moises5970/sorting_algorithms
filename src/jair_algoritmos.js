class SortingAlgorithms {
    
    // Bubble Sort
    static bubbleSort(array) {
        let n = array.length;
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (array[j] > array[j + 1]) {
                    let temp = array[j];
                    array[j] = array[j + 1];
                    array[j + 1] = temp;
                }
            }
        }
    }

    // Merge Sort
    static mergeSort(array) {
        if (array.length <= 1) return array;

        let mid = Math.floor(array.length / 2);
        let left = array.slice(0, mid);
        let right = array.slice(mid);

        // CAMBIO NECESARIO 1: Usar el nombre de la clase para llamar a la función estática.
        left = SortingAlgorithms.mergeSort(left);
        right = SortingAlgorithms.mergeSort(right);
        
        // CAMBIO NECESARIO 2: Usar el nombre de la clase para llamar a la función estática.
        return SortingAlgorithms.merge(left, right);
    }

    static merge(left, right) {
        let result = [];
        let i = 0, j = 0;

        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) {
                result.push(left[i++]);
            } else {
                result.push(right[j++]);
            }
        }

        while (i < left.length) {
            result.push(left[i++]);
        }

        while (j < right.length) {
            result.push(right[j++]);
        }

        return result;
    }

    // Quick Sort
    static quickSort(array, low = 0, high = array.length - 1) {
        if (low < high) {
            // CAMBIO NECESARIO 3: Usar el nombre de la clase para llamar a la función estática.
            let pi = SortingAlgorithms.partition(array, low, high);
            // CAMBIO NECESARIO 4: Usar el nombre de la clase para llamar a la función estática.
            SortingAlgorithms.quickSort(array, low, pi - 1);
            // CAMBIO NECESARIO 5: Usar el nombre de la clase para llamar a la función estática.
            SortingAlgorithms.quickSort(array, pi + 1, high);
        }
    }

    static partition(array, low, high) {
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
    }
}

// Función para generar array aleatorio
function generateRandomArray(size, min = 1, max = 200000) {
    let array = [];
    for (let i = 0; i < size; i++) {
        array.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return array;
}

// Función para medir tiempo en ticks
function measureTime(algorithm, array, algorithmName) {
    let arrayCopy = [...array];
    let start = process.hrtime.bigint();
    
    // CAMBIO NECESARIO 6: Se corrigió la lógica para manejar el retorno de mergeSort.
    // Merge Sort devuelve un nuevo array, no modifica el original.
    let sortedArray;
    if (algorithmName.includes("Merge Sort")) {
        sortedArray = algorithm(arrayCopy);
    } else {
        algorithm(arrayCopy);
        sortedArray = arrayCopy; // Para que el arrayCopy ordenado no se pierda.
    }
    
    let end = process.hrtime.bigint();
    let timeTicks = end - start;
    
    console.log(`${algorithmName}: ${timeTicks} ticks`);
    return timeTicks;
}

// Configuración
const arraySize = 150000; // Puedes aumentar este número para probar
const testArray = generateRandomArray(arraySize);

console.log(`🔢 Array size: ${arraySize} elements`);
console.log("⏰ Measuring execution time in ticks:\n");

// Medir tiempos
const bubbleTime = measureTime(SortingAlgorithms.bubbleSort, testArray, "Bubble Sort");
const mergeTime = measureTime(arr => SortingAlgorithms.mergeSort(arr), testArray, "Merge Sort ");
const quickTime = measureTime(SortingAlgorithms.quickSort, testArray, "Quick Sort ");

/*console.log("\n📊 Results:");
console.log(`Bubble Sort: ${bubbleTime} ticks`);
console.log(`Merge Sort:  ${mergeTime} ticks`);
console.log(`Quick Sort:  ${quickTime} ticks`);*/

//codigo original de Jair Lopez Perez - usado con permiso
//disponible en: https://github.com/jflowt01/Algoritmos-/blob/6505215ca7bcd6ea92152dcdf5dc4c1c4ac6875f/src/bublesort.js