async function getInfo() {
    const response = await fetch('./json/data.json');
    var json_data = await response.json();
    return json_data;
};

function getsecondSection(input, value) {
    for (var i = 0; i < value.length; i++) {
        var image = value[i].getElementsByTagName("img")[0];
        var heading = value[i].getElementsByTagName("h2")[0];
        var paragraph = value[i].getElementsByTagName("p")[0];

        image.src = "images/" + input["secondSection"][i]["image"];
        heading.innerHTML = input["secondSection"][i]["heading"];
        paragraph.innerHTML = input["secondSection"][i]["text"];
    }
}

function getthirdSection(input, value) {

    for (var i = 0; i < value.length; i++) {
        value[i].innerHTML = input["thirdSection"]["text"][i];
    }
}

function getfourthSection(input, value) {

    for (var i = 0; i < value.length; i++) {
        var image = value[i].getElementsByTagName("img")[0];
        var heading = value[i].getElementsByTagName("h2")[0];
        var paragraph = value[i].getElementsByTagName("p")[0];

        image.src = "images/" + input["fourthSection"][i]["image"];
        heading.innerHTML = input["fourthSection"][i]["heading"];
        paragraph.innerHTML = input["fourthSection"][i]["text"];
    }
}
getInfo()
    .then(data => {
        var secondSection = document.getElementsByClassName("cardClass");
        var thirdSection = document.getElementsByClassName("thirdSection")[0].getElementsByClassName("thirdDiv");
        var fourthSection = document.getElementsByClassName("row");

        getsecondSection(data, secondSection)
        getthirdSection(data, thirdSection)
        getfourthSection(data, fourthSection)

    });