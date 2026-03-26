// the comparr button
let btn = document.getElementById("compare-btn")
let clearBtn = document.getElementById("clear-btn")
let result = document.getElementById("result")

btn.onclick = function () {

    // clearing old results
    result.innerHTML = ""

    let exp = document.getElementById("expected").value
    let act = document.getElementById("actual").value

    // if there's nothinh typed
    if (exp === "" || act === "") {
        result.innerHTML = "<li>Please enter text in both areas</li>"
        return
    }

    let expLines = exp.split("\n")
    let actLines = act.split("\n")

    let list = document.createElement("ol")
    list.id = "differences"

    // checkingn if the number of lines same
    if (expLines.length !== actLines.length) {
        let li = document.createElement("li")
        li.textContent = "Number of lines differ: " + expLines.length + " vs " + actLines.length
        list.appendChild(li)
        result.appendChild(list)
        return
    }

    let diff = false

    // going through lines
    for (let i = 0; i < expLines.length; i++) {
        if (expLines[i] !== actLines[i]) {
            let li = document.createElement("li")
            li.textContent = "Line " + (i + 1) + " is different"
            list.appendChild(li)
            diff = true
        }
    }

    if (diff) {
        list.className = "change"

        let msg = document.createElement("p")
        msg.textContent = "Texts are different"
        result.appendChild(msg)
    } else {
        list.className = "nochange"

        let li = document.createElement("li")
        li.textContent = "No differences found"
        list.appendChild(li)
    }

    result.appendChild(list)
}

// clear button
clearBtn.onclick = function () {
    document.getElementById("expected").value = ""
    document.getElementById("actual").value = ""
    result.innerHTML = ""
}