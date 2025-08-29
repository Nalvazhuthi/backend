const fs = require("fs")

// Reading files
fs.readFile("../docs/blog.txt", (err, data) => {
    console.log('data: ', data.toString());
})


// Writing files
fs.writeFile("../docs/sample.txt", "Hello world", () => {
    console.log("File has been written");
})

// Directories
if (!fs.existsSync("../assets")) {

    fs.mkdir("../assets", (err) => {
        if (err) return;
        console.log("Folder Created");
    })
} else {
    fs.rmdir("../assets", (err) => {
        console.log("Folder Deleated");
    })
}

// Deleting files