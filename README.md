# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


usestate
contextapi
redux toolkit


let [name,setnam=usestate(0)
npm install @reduxjs/toolkit react-redux

store: central point 
slice:  initial state,reducers,actions
action  : event work define
reducers : next data 
payload : data 

src=>
app/store.js:
features/
cart.jsx
product.jsx

components 
cards
products

app.jsx
main.jsx

1) slice create :
name
inital state
reducers: data update
extra reducers: extra api 

2) store create :
define configureStore : name ():reducers:

3) provider : 
store : give to app

4) usedispatch: function 
5) useselector : value 











