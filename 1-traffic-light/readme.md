1-traffic-light
---
- ### This time the loop was changed to a for loop that will run the code 6 times. Why was that needed?

### Answer
- Because now we don’t want to count “full rotations” of the traffic light — we just want to run a
fixed number of steps .The for loop is shorter and easier when we know the number in advance.
---
- ### Why was the trafficLight added to the main function and not left at the top of the file?

### Answer

- Because putting trafficLight inside main keeps it safe and private for just that part of the program. If it was at the top, it would be global and can be changed by mistake anywhere. So, it’s better to put it in main to keep the code clean and avoid problems.
---
- ### What do you think is the advantage of having the getCurrentTrafficLightState and getNextStateIndex functions?
### Answer
- Help make the code clear and easy to read. They do one small job each, so I do not have to write the same code many times. If I want to change how the traffic light works, I only change the function, not all the program. This saves time and stops mistakes.

