/* Asynchronous function: Callback vs Async vs Promise

    DEFINE          CALL
    callback        function  // ba'zan async ko'rinishida ba'zan (javob tayyor bo'lsa) sync ko'rinishida ishga tushadi 
    async/await     then/catch  async/await   // setTimeOut hamda setInterval ishlanmaydi 
    promise         then/catch  async/await

*/


// CALLBACK
// // define 
// function division(a, b, callback) {
//     if (b === 0) {
//         callback('Not divided by zero');
//     } else {
//         callback(null, a % b);
//     }
// }

// // call
// division(11, 0, function (err, data) {
//     if (err) console.log('ERROR:', err);
//     else {
//         console.log('RESULT:', data);
//         console.log('...');
//     }
// });



// Asynchronous

// async function division(a, b) {
//     if (b === 0) {
//         throw new Error("Not divided by zero")
//     } else {
//         setInterval(function() {
//             return a % b;
//         }, 2000);
//     }
// }

// division(10, 3).then(data => {
//     console.log("Result:", data)
//     console/log("----")
// }).catch(err => {
//     console.log("Error division:", err)
// })


// Promise

function division(a, b) {
    return new Promise((resolve, reject) => {
        if (b === 0) {
            reject("Not divided by zero")
        } else {
            setTimeout(function () {
                resolve(a % b);
            }, 5000);
        }
    })
}

division(10, 4).then(data => {
    console.log("Result:", data)
    console.log("----")

    division(10, 4).then(data => {
        console.log("Result:", data)
        console.log("----")

        division(10, 4).then(data => {
            console.log("Result:", data)
            console.log("----")
        }).catch(err => {
            console.log("Error division:", err)
        })
    }).catch(err => {
        console.log("Error division:", err)
    })
}).catch(err => {
    console.log("Error division:", err)
})

// Promise hell