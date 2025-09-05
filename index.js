//trip examples
var trips = [
    { id: 1, destination: "Madrid", duration: 7, personNumber: 2, type: "beach", progress: "not-started" },
    { id: 2, destination: "Swiss Alps", duration: 10, personNumber: 4, type: "mountain", progress: "planned"
    },
    { id: 3, destination: "New York", duration: 5, personNumber: 1, type: "city-break", progress: "in-progress" },
    { id: 4, destination: "Amazon Rainforest", duration: 14, personNumber: 3, type: "adventure", progress: "completed" },
];
function getFirstElement(array) {
    return array[0];
}
function finID(array, id) {
    return array.find(function (item) { return item.id === id; });
}
function isArrayEmpty(array) {
    return array.length === 0;
}
//usage
console.log("First trip: ", getFirstElement(trips));
console.log("Is trip list empty?", isArrayEmpty(trips));
console.log("find trip with ID 2: ", finID(trips, 2));
console.log("find trip with ID 5: ", finID(trips, 5));
