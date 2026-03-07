import "bootstrap";
import "./style.css";


function domain () {

    let pronoun = ['the', 'our'];
    let adj = ['great', 'big'];
    let noun = ['jogger', 'racoon'];
    let ext = ['.com', '.net', '.us', '.io'];

    const domainExt = {'.com': [], '.net': [], '.us':[], '.io': []}

    let count = 0;

    for (let i of pronoun) {
        for (let j of adj) {
            for (let k of noun) {
                for (let l of ext) {
                  const domainName = `${i}${j}${k}${l}`;
                  console.log(domainName);
                  count++;

                  if (domainExt[l]) {
                    domainExt[l].push(domainName);
                  }
                }
            }
        }
    }
    console.log(domainExt['.com']);
    console.log(domainExt['.net']);
    console.log(domainExt['.us']);
    console.log(domainExt['.io']);
    console.log(`The total is ${count}`)
}

domain();