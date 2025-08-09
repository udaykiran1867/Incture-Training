import React,{Component} from "react";

class LifeCycleSecond extends Component{
    constructor(props){
        super(props);
        this.state={
            value:0
        }
        console.log("constructor is called")
    }
    static getDerivedStateFromProps(props,state){
        console.log(" static method is called")
        return null
    }
    shouldComponentUpdate(nextProps,nextState){
        console.log("update method is called")
        return true;
    }
    getSnapshotBeforeUpdate(prevProps,prevState){
        console.log("snapshot methiod is called ")
        return null
    }
    componentDidUpdate(prevProps,prevState,snapshot){
         console.log("componentdidupdate method is called ")
    }
    
render(){
    console.log("render is called")
    return(
        <div>
            <h1>upadating phase</h1>
            <h2>value:{this.state.value}</h2>
            <button onClick={()=>this.setState({value:this.state.value+1})}>Increment</button>   
          
        </div>
       
    )
}
componentDidMount(){
        console.log("componentDidMount() called ...")
    }
}

export default LifeCycleSecond