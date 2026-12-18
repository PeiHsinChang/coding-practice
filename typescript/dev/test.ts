function alertName(): void {
    alert('My name is Tom');
}
function Player() { }

console.log(Player)
console.log(Player.prototype)
console.log(Player.prototype.constructor)
console.log(Player.prototype.constructor === Player) //true


interface Person {
    readonly id: number|string;
    name: string;
    // age?: number;
    [propName: string]: any;
}

let tom: Person = {
    id : 89757,
    name: 'Tom',
    gender: 'male'
};

    // tom.id = 89757;

let fibonacci: object|string[] = [{}, {},'222'];

// fibonacci.push({});
let fibonacci1: Array<number> = [1, 1, 2, 3, 5];



export {};
