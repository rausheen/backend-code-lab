const os = require('os');
const fs = require('fs');
const path = require('path');
const http = require('http');
const username= os.userInfo().username;
console.log(username);
const userDir = path.join(__dirname,username);
fs.mkdir(username,{recursive:true},(err)=>{
    if (err) {
        console.error('Error Creating Directory:', err);
        return;
    }
    console.log('Directory created successfully!');
});
const homedir = os.homedir();
const platform = os.platform();
const totalMemory = os.totalmem(); // <-- fixed here
const server = http.createServer((req,res)=>{
    const systeminfo = `Home Directory: ${homedir}\nTotal Memory: ${totalMemory} bytes\nplatfrom: ${platform}`;
    const filePath = path.join(userDir, 'system_info.txt');
    fs.writeFile(filePath,systeminfo,(err)=>{
        if (err) {
            console.error('Erroe Writing to file:', err);
            res.end('Error writing to file');
            return;
        }
        console.log('File Written Sucessfully!');
        res.end('System info Written to file.\n'+ systeminfo);
    });
});

server.listen(1500, () => {
  console.log('Server running on http://localhost:1500');
});



// To run this code, save it in a file named question1.js and execute it using Node.js.
// command: node question1.js or nodemon question1.js
// yeh code karne par baad, aapko apne home directory mein ek folder create hoga jiska naam aapka "Rausheen Hasan" hoga.
// system_info.txt file k under jo bhi information hogi wo 'http//localhost:1500' par show hogi.


// terminal = terminal mein yeh show hoga => terminal Output

// Rausheen Hasan
// Server running on http://localhost:1500/
// Directory created successfully!
// File Written Sucessfully!
// File Written Sucessfully!


//file name 'system_info.txt
