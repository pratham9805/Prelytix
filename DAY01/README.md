=> React Tasks Project

=> Virtual DOM and Stamina Updates

React uses the Virtual DOM to track changes in the stamina state.  
When the stamina value changes, React updates only the changed part of the UI instead of reloading the full page, making the app faster and more efficient.


=> Modulus Logic for Every 5th Click

javascript
if (newClickCount % 5 === 0) {
   damage = 15;
}


The modulus operator `%` checks if the click count is divisible by 5.  
If true, the stamina decreases by 15 instead of 2.



=> Vite vs Create React App (CRA)

=> Vite
- Vite provides faster startup and build speed.
- Vite uses modern ES Modules instead of bundling everything first.
- Vite gives faster Hot Module Replacement (HMR).

=> Create React App (CRA)
- CRA has slower startup and build speed compared to Vite.
- CRA uses Webpack for bundling.
- CRA has slower Hot Reload performance.