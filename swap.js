function toggleStyle() {
    const styleSheet = document.getElementById("mainStyleSheet");
    const currentCSS = styleSheet.getAttribute("href");
    let newCSS = "";

    if (currentCSS === "style_2.css"){
        newCSS = "style_1.css";
    }

    else{
        newCSS = "style_2.css";
    }


    styleSheet.setAttribute("href", newCSS);
    localStorage.setItem("cssFile", newCSS);
}


window.onload = function() {
    const cssFile = localStorage.getItem("cssFile");
    const styleCSS = document.getElementById("mainStyleSheet");
    // styleCSS.setAttribute("href", cssFile);

    if (cssFile && cssFile !== "null") {
        styleCSS.setAttribute("href", cssFile);
    }
}
