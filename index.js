let ul = document.createElement("ul")//unordered list creation
ul.id = "unordered_list"
let list = document.querySelector(".list")
list.appendChild(ul)
let count = 0;

function getText(){//to extract text from the input region
    let text = document.querySelector(".given_task").value
    if(text != "")
    {
        return text
    }
    else
    {
        return "" // when text is empty
    }
}

function assign_id_class(el1 , el2)//giving unique id to tasks and delete button
{
    count++
    el1.id = "task" + count
    el2.id = "delete" + count
    el1.className = "tsk"
    el2.className = "delete"
}

document.querySelector(".submit").addEventListener("click" , function(){
    let value = getText();
    if(value != "")
    {
        const now = new Date()
        const timing = now.toLocaleTimeString()//assigning time to the listed activity
        let li = document.createElement("li")
        let button = document.createElement("button")
        assign_id_class(li , button)


        //important point add the event listener to the butto right after its creation
        button.addEventListener("click" , function(){
            let task_delete = button.parentElement
            task_delete.remove()
        })

        li.innerHTML = value + " " + timing
        button.innerHTML = "delete"
        button.style.marginLeft = "4px"
        ul.appendChild(li)
        li.appendChild(button)

        document.querySelector(".given_task").value = ""
        console.log(button.parentElement);
        console.log(li.parentElement);


    }
    else
    {
        document.querySelector(".heading").innerHTML = "INVALID TASK"
    }

})

window.addEventListener("keydown" , function(event){// when enter key is pressed adding eventlistener to the entire web page
    if(event.key === "Enter")
    {
        let value = getText();
        if(value != "")
        {

            const now = new Date()
            const timing = now.toLocaleTimeString()
            let li = document.createElement("li")
            let button = document.createElement("button")
            assign_id_class(li , button)

        //important point add the event listener to the butto right after its creation
        button.addEventListener("click" , function(){
            let task_delete = button.parentElement
            task_delete.remove()
        })

        li.innerHTML = value + " " + timing
        button.innerHTML = "delete"
        button.style.marginLeft = "4px"
        ul.appendChild(li)
        li.appendChild(button)

        document.querySelector(".given_task").value = ""


        }
        else
        {
            document.querySelector(".heading").innerHTML = "INVALID TASK"
        }
    }
})
