const fs = require('fs');
const path = require('path');

fs.readdir(__dirname, (err, fileDetails) => {
    if (err) {
        console.error('Error reading directory:', err);
        return;
    }
    console.log(fileDetails);
    const txtFiles = fileDetails.filter(file => path.extname(file) === '.txt');
    console.log(txtFiles);

    // Ensure the directory exists before moving files
    const txtDir = path.join(__dirname, 'txt_Files');
    if (!fs.existsSync(txtDir)) {
        fs.mkdirSync(txtDir);
    }

    txtFiles.forEach(file => {
        console.log(file);
        const currentPath = path.join(__dirname, file);
        console.log(currentPath);
        const newPath = path.join(txtDir, file);
        console.log(newPath);

        fs.rename(currentPath, newPath, err => { //fs.rename used kar l file ko move bhi kar sakte hain or kisi bhi file ka naam bhi change kar sakte hain.
            if (err) {
                console.error('Error moving file:', err);
            } else {
                console.log('File moved successfully:', file);
            }
        });
    });
});


// jitne bhi text files honge wo sab 'txt_Files' folder mein move ho jayenge.
// is code ko run karne ke liye aapko terminal mein yeh command run karna hoga:
// node question2.js or nodemon question2.js
// is code ko run karne par aapko terminal mein yeh output milega:
// [ 'question1.js', 'question2.js', 'system_info.txt', 'txt_Files' ]
// [ 'system_info.txt' ]
// 'fs.rename' function ka use karke aap kisi file ya folder ka naam change kar sakte hain ya usko ek jagah se doosri jagah move bhi kar sakte hain.