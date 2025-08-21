2-experiments
---
- ### The `valueCounts` is implemented as an array. Do you think there is another way to store this? Why do you think the decision was made to go with an array?

### Answer
Yes, instead of an array, you could use an object or a Map, where the keys are numbers from 1 to 6, and the values represent the counts.
#### Using an Object

```js
const valueCounts = {
  1: 0,
  2: 0,
  3: 0,
  4: 0,
  5: 0,
  6: 0,
};

// Counting
const roll = Math.floor(Math.random() * 6) + 1;
valueCounts[roll]++;
```

#### Using a Map

```js
const valueCounts = new Map([
[1, 0],
[2, 0],
[3, 0],
[4, 0],
[5, 0],
[6, 0],
]);

// Counting
const roll = Math.floor(Math.random() * 6) + 1;
valueCounts.set(roll, valueCounts.get(roll) + 1);
```

- The array was chosen because it is simple and works well with numbers in order. The dice values go from 1 to 6, so using an array makes it easy to add counts for each number quickly. It doesn’t need extra steps or hard code. This makes the code easy to read and use.
---
- ### What do you think about the code division? Would you add another function or maybe remove one? Why?
 ### Answer

I would **add** one function for showing results. Right now it just prints an ugly list of numbers. A display function would make it look nice and easy to read.

I would **not remove** any functions. Both functions do important jobs:

- `runExperiment` - does the dice rolling
- `main` - runs everything


Example Display Function

```js
function displayResults(results, sampleSize) {
    console.log("Sample size: " + sampleSize + " rolls");
    for (let i = 0; i < results.length; i++) {
        console.log("Face " + (i + 1) + ": " + results[i] + "%");
    }
    console.log("----------");
}
```