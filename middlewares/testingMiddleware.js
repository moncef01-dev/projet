// Middlewares are just function that run before the request handlers
// They have access to the request and response objects and can modify them

// The next function allows the middleware to move on to the next function
function sayHello(req, res, next){
    console.log(`Hello from ${req.url}`);
    res.status(200)

    // Not invoking it, would make the endpoint get stuck here lol
    next()
}

export {sayHello}