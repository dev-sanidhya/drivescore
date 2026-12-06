# drivescore

DriveScore - turn trip events into driver risk and coaching

Paste trip summaries per driver (distance, harsh braking, harsh acceleration, overspeed minutes, phone minutes). DriveScore scores each driver, ranks risk and names the one behaviour to coach first.

Road safety programmes work when coaching is specific. Paste trip rows and DriveScore combines each driver's trips, normalises events per 100 km so long and short drivers compare fairly, weights the behaviours (phone use counts most, then harsh braking, harsh acceleration and overspeed), gives a 0 to 100 score, a tier (good, coach, urgent) and the single behaviour that costs the driver the most points. Runs in your browser.

## Run it

Open `index.html` in a browser. No build step, no server, no dependencies.

## Test it

```
node test.js
```
