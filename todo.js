let  task = [];

let chose = prompt("Enter your function: ");

while(true){
    if(chose=="Quit"){
        console.log("you have quit");
        break;
    }
    else if(chose=="List"){
        console.log("--------------------");
        if(task.length==0){
            console.log("No tasks available");
        }
        else{
            for(ele in task){
                console.log(ele);
            }
        }
    }
    else if(chose=="add"){
        let addtask = prompt("Enter your task to add:  ");
        task.push(addtask);
    }
    else if(chose == "delete"){
        if(task.length==0){
            console.log("No tasks available to delete");
        }
        else{
            let delidx = prompt("enter hte index of the task to delete: ");
            if(delidx >= task.length){
                console.log("Invalid index");
            }
            else{
                task.splice(delidx,1);
                console.log("Task deleted successfully");
            }
        }
    }
    else if(chose == "list"){
        console.log("--------------------");
        if(task.length==0){
            console.log("No tasks available");
        }
        else{
            for(ele in task){
                console.log(ele);
            }
        }
    }
    else{
        console.log("Invalid command, please try again");
    }
    chose = prompt("Enter your task: ");
}