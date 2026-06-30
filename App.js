
// <div class="parent">
//     <div class="child">
//         <h1>I am H1</h1>
//         <h2>I am H2</h2>
//     </div>

//     <div class="child">
//         <h1>I am H1</h1>
//         <h2>I am H2</h2>
//     </div>
// </div>


    const parent = React.createElement(
        'div', 
        {className:"parent"}, [
            React.createElement('div', {className: 'child1' }, [React.createElement('h1',{id:'headling1'},'Hello World ! from React'),React.createElement('h2',{id:'head2'},'Hello World ! from React')]),
            React.createElement('div', {className: 'child2' }, [React.createElement('h1',{id:'child2_headling1'},'Hello World ! from React'),React.createElement('h2',{id:'child2_head2'},'Hello World ! from React')])
        ]
    );



const root = ReactDOM.createRoot(document.getElementById('root'));
console.log(root);

root.render(parent);

 div.render(heading);

//  const heading = ;
// console.log(typeof heading);