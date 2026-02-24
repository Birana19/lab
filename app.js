console.log("Hello from NodeJS!");


const myModule = require('./my-module.js');
console.log(myModule.myFunction());

const fs = require('fs');
fs.readFile('file.txt', 'utf8', function(err, data){
  if(err) throw err;
  console.log("Read from file.txt:", data);
});

fs.writeFile('file.txt', 'Hello World!', function(err){
  if(err) throw err;
  console.log("File saved!");
});

const https = require('https');
https.get('https://jsonplaceholder.typicode.com/posts/1', (resp) => {
  let data = '';
  resp.on('data', (chunk) => { data += chunk; });
  resp.on('end', () => { console.log("HTTP GET response:", JSON.parse(data)); });
}).on('error', (err) => { console.log("Error:", err.message); });

const condition = true;
const myPromise = new Promise((resolve, reject) => {
  if(condition) resolve('Promise Success!');
  else reject('Promise Failure!');
});

myPromise.then(result => console.log(result))
         .catch(error => console.log(error));


async function myFunction() {
  try {
    const result = await myPromise;
    console.log("Async/Await result:", result);
  } catch (error) {
    console.log(error);
  }
}
myFunction();