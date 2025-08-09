import React,{Component} from "react";
import TimerComponent from "./Timer";

class LifeCycleThird extends Component{
    constructor(){
        super();
        console.log("Created")
        this.state={
        showTimer :true
    }
    }
    toggleTimer=()=>{
        this.setState({showTimer: !this.state.showTimer})
    }
    render(){
        return(
            <div>
                <button onClick={this.toggleTimer}>toggle timer</button>
                {this.state.showTimer&& <TimerComponent/>}
            </div>
        )
    }
}
export default LifeCycleThird