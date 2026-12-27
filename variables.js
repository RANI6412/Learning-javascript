//there are 3 types of variables var,let,const
// var,let,const
//var is function scoped
//let,const are scoped

function test() {
    if (true) {
        var x = 10;
    }
    console.log(x);// output will be 10
}
test();
console.log(x);//  here Reference Error
// x is the function scoped so it can be accessed any where in the function.
// var x is the in the block inside the function.the scope of it not upto the block.