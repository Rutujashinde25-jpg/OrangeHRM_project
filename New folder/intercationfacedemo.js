/**
 * @interface
 */

function shape() {

}

/**
 * @function
 * @name getArea
 * @memberof shape
 * @description This function is used to calculate the area of a shape.
 * @returns {number} The area of the shape.
 */

class rectangle {

    constructor(length, width) {
        this.length = length;
        this.width = width;
    }

    getArea() {
        return this.length * this.width;
    }

}

// Create object
let obj = new rectangle(20, 10);

// Call method
console.log(obj.getArea());