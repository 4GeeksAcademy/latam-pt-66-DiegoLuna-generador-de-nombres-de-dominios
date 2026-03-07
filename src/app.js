import "bootstrap";
import "./style.css";


function domain () {

    let pronoun = ['the', 'our'];
    let adj = ['great', 'big'];
    let noun = ['jogger', 'racoon'];
    let ext = ['.com', '.net', '.us', '.io'];

    let com = [];
    let net = [];
    let us = [];
    let io = [];

    let count = 0;

    for (let i of pronoun) {
        for (let j of adj) {
            for (let k of noun) {
                for (let l of ext) {
                  console.log(`${[i]}${[j]}${[k]}${[l]}`);
                  count++;
                  if((`${[i]}${[j]}${[k]}${[l]}`).includes('.com')){
                    com.push(`${[i]}${[j]}${[k]}${[l]}`);
                  }
                  if((`${[i]}${[j]}${[k]}${[l]}`).includes('.net')){
                    net.push(`${[i]}${[j]}${[k]}${[l]}`);
                  }
                  if((`${[i]}${[j]}${[k]}${[l]}`).includes('.us')){
                    us.push(`${[i]}${[j]}${[k]}${[l]}`);
                  }
                  if((`${[i]}${[j]}${[k]}${[l]}`).includes('.io')){
                    io.push(`${[i]}${[j]}${[k]}${[l]}`);
                  }
                }
            }
        }
    }
    console.log(com);
    console.log(net);
    console.log(us);
    console.log(io);
    console.log(`The total is ${count}`)
}

domain();