//lệnh xuất 
console.log("Hello Testing 05")

//khai báo biến
//3 cách khai báo biến: var, let ,const 
//var: có thể khai báo lại, có thể gán lại giá trị, có thể khai báo lại trong cùng 1 scope
//let: không thể khai báo lại, có thể gán lại giá trị, không thể khai báo lại trong cùng 1 scope
//const: không thể khai báo lại, không thể gán lại giá trị, không thể khai báo lại trong cùng 1 scope
var name = "Thành"
var name = "Thành" //có thể khai báo lại mà không gây lỗi

let age = 18;
// let age = 18; - không thể khai báo lại 
age = 19; // có thể gán lại giá trị

const PI = 3.14; //giống final bên java - không thể gắn lại giá trị 
//scope: global scope (biến toàn cục) và local scope (biến cục bộ)

function testScope() {
    let address = "Hà Nội"
}

let address = "Hà Nội"

//kiểu dữ liệu: string, number, boolean, null, undefined, object, array - khác java không cần khai báo kiểu dữ liệu lúc khai báo biến
let string = "Hello"
let number = 10
let boolean = true
let object = {
    name: "Thành",
    age: 18
}
let array = [1, 2, 3, 4, 5]

