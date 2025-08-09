import React,{Component} from "react";

class ErrorBoundary extends React.Component{
       constructor(props){
        super(props);
        this.state={
            hasError:false}
        }
       static getDrivedStateFromError(error){
        return {hasError:true};
       }
       componentDidCatch(error,errorInfo){
        console.log("error caught by error bondary:",error,errorInfo)
       }
       render(){
        if(this.state.hasError){
            return <h2>Something went wrong:please after some time</h2>

        }
        return this.props.children
       }
}
export default ErrorBoundary