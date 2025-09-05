//types of travel 
type TravelType = "city-break" | "adventure" | "mountain" | "beach" | "cruise";
type Travelprogress = "planned" | "not-started" | "in-progress" | "completed";

//interface for travel object
interface Trip{
    readonly id: number;
    destination: string;
    duration: number;
    personNumber: number;
    type: TravelType;
    progress: Travelprogress;
}

//trip examples
const trips: Trip[] = [
    {id:1, destination: "Madrid", duration: 7, personNumber: 2, type: "beach", progress: "not-started"},
    {id:2, destination: "Swiss Alps", duration: 10, personNumber: 4, type: "mountain", progress: "planned"
    },
    {id:3, destination: "New York", duration: 5, personNumber: 1, type: "city-break", progress: "in-progress"},
    {id:4, destination: "Amazon Rainforest", duration: 14, personNumber: 3, type: "adventure", progress: "completed"},
];

function getFirstElement<T>(array: T[]): T | undefined{
    return array[0];
}
function finID<T extends {id: number}>(array: T[], id:number): T | undefined {
    return array.find (item => item.id ===id);
}
function isArrayEmpty<T>(array: T[]): boolean {
    return array.length === 0;
}

//usage

console.log("First trip: ", getFirstElement(trips));
console.log("Is trip list empty?", isArrayEmpty(trips));
console.log("find trip with ID 2: ", finID(trips, 2));
console.log("find trip with ID 5: ", finID(trips, 5));
