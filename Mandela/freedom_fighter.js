// getting things from the page
let pics = document.getElementById("pics")
let favorites = document.getElementById("favorites")
let actions = document.getElementById("actions")

let images = document.querySelectorAll("#pics img")
let selectedCount = 0

images.forEach(function (img) {

    img.title = img.alt

    img.onclick = function () {

        if (img.parentElement.id === "pics") {
            favorites.appendChild(img)
            img.style.border = "3px solid green"
            selectedCount++

            let li = document.createElement("li")
            li.textContent = "Moved " + img.getAttribute("src") + " to favorites"
            actions.appendChild(li)

            alert(img.alt + " selected as favorite number " + selectedCount)

            if (selectedCount === images.length) {
                alert("All images have been selected!")
            }
        }
        else {
            pics.appendChild(img)
            img.style.border = ""
            selectedCount--

            let li = document.createElement("li")
            li.textContent = "Reverted " + img.getAttribute("src") + " back to the main list"
            actions.appendChild(li)
        }
    }

})