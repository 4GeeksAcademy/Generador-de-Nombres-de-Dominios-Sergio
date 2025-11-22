let pronoun = ['the', 'our'];

let adj = ['great', 'big'];

let noun = ['jogger', 'racoon'];

let extension = ['.com', '.net', '.es', '.io'];

let domainList = [];

for (let i = 0; i < pronoun.length; i++) {
    for (let j = 0; j < adj.length; j++) {
        for (let k = 0; k < noun.length; k++) {
            for (let l = 0; l < extension.length; l++){
                let mainDomain = pronoun[i] + adj[j] + noun[k] + extension[l];

                domainList.push(mainDomain);
            }
        }
    }
}

let htmlContent = domainList.join('<br>')

let domainContainer = document.getElementById("domain");

domainContainer.innerHTML = htmlContent;