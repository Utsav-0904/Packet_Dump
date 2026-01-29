let count = 0;

let id = setInterval(() => {
    console.log("Hello");
    count++;

    if (count === 3) {
        clearInterval(id);
    }
}, 2000);