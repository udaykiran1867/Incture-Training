// function Card(props){    //normal usage of props
//     return (
//         <div>
//             <h2>Welcome :{props.name}</h2>
//             <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Odio, eligendi eum qui quaerat unde excepturi hic quos ut itaque maxime culpa velit at, cumque vitae?</p>
//         </div>
//     )
// }
// export default Card;



// function Card({name}){               // destructuring of the props
//     return (
//         <div>
//             <h2>Welcome :{name}</h2>
//             <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Odio, eligendi eum qui quaerat unde excepturi hic quos ut itaque maxime culpa velit at, cumque vitae?</p>
//         </div>
//     )
// }
// export default Card;

function Card(props){               // passing the function using the props
    return (
        <div>
            <h2>Card Component</h2>
          <button onClick={props.onClick}>{props.label}</button>
        </div>
    )
}
export default Card;