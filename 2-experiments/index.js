"use strict";

function runExperiment(sampleSize) {
    const valueCounts = [0, 0, 0, 0, 0, 0];

for(let i = 0; i < sampleSize; i++){
    const rolls = Math.floor(Math.random() * 6) + 1;
    valueCounts[rolls - 1]++;
}

    const results = [];
    for (const counts of valueCounts) {
        const percent = counts / sampleSize * 100;
        results.push(percent.toFixed(2));
    }

    return results;
}

function main() {
    const sampleSizes = [100, 1000, 1000000];

    for (const size of sampleSizes) {
        const results = runExperiment(size);
        console.log(results);
    }
}

main();