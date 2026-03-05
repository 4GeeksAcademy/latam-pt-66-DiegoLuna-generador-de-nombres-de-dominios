
function domain () {

    let pronoun = ['the', 'our'];
    let adj = ['great', 'big'];
    let noun = ['jogger', 'racoon'];
    let ext = ['.com', '.net', '.us', '.io'];

    for (let i of pronoun) {
        for (let j of adj) {
            for (let k of noun) {
                for (let l of ext) {
                    console.log (`${[i]}${[j]}${[k]}${[l]}`);
                }
            }
        }
    }
}

domain();