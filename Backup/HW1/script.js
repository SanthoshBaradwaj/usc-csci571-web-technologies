async function fetchData() {
    const response = await fetch('./data.json');
    let returnJSON = await response.json();
    return returnJSON;
}

fetchData().then(
    function(d) {
        for (let section in d) {
            if (d[section] instanceof Object) {
                if (section === 'section2') {
                    var sectionDiv = document.getElementById(section);
                    for (let imageObject in d[section]) {
                        if (d[section][imageObject] instanceof Object) {
                            var newGridElement = document.createElement('div');
                            var newGridTitle = document.createElement('h3');
                            var newGridText = document.createElement('p');
                            var newGridImage = document.createElement('img');
                            newGridElement.className = 'grid-item';

                            newGridTitle.textContent = d[section][imageObject].heading;
                            newGridImage.src = "./images/" + d[section][imageObject].image;
                            var textNode = document.createTextNode(d[section][imageObject].text);
                            newGridText.appendChild(textNode);
                            newGridElement.appendChild(newGridImage);
                            newGridElement.appendChild(newGridTitle);
                            newGridElement.appendChild(newGridText);

                            sectionDiv.appendChild(newGridElement);
                        }
                    }
                } else if (section === "section3") {
                    var sectionDiv = document.getElementById(section);
                    for (let imageObject in d[section]) {
                        if (d[section][imageObject] instanceof Array) {
                            var newSectionParaDiv = document.createElement('div');
                            newSectionParaDiv.className = 'section3Para';
                            for (let str in d[section][imageObject]) {
                                var newGridText = document.createElement('p');
                                var textNode = document.createTextNode(d[section][imageObject][str]);
                                newGridText.appendChild(textNode);
                                newSectionParaDiv.appendChild(newGridText);
                            }
                            sectionDiv.appendChild(newSectionParaDiv);

                            var newSectionImageDiv = document.createElement('div');
                            newSectionImageDiv.className = 'section3Img';
                            var newGridImage = document.createElement('img');
                            newGridImage.src = "./images/los_skyline.png";
                            newSectionImageDiv.appendChild(newGridImage);
                            sectionDiv.appendChild(newSectionImageDiv);
                        }
                    }
                } else if (section === 'section4') {
                    var sectionDiv = document.getElementById(section);
                    for (let imageObject in d[section]) {
                        if (d[section][imageObject] instanceof Object) {
                            var section4Div = document.getElementById('section4');
                            var section4TextDiv = document.createElement('div');
                            var section4ImageDiv = document.createElement('div');
                            var section4Image = document.createElement('img');
                            var section4TextHeader = document.createElement('h2');
                            section4TextHeader.textContent = d[section][imageObject].heading;
                            var section4TextPara = document.createElement('p');
                            var textNode = document.createTextNode(d[section][imageObject].text);
                            section4TextPara.appendChild(textNode);
                            section4TextDiv.appendChild(section4TextHeader);
                            section4TextDiv.appendChild(section4TextPara);
                            if (d[section][imageObject].heading === "Hollywood") {
                                section4TextDiv.className = 'section4TextP1';
                                section4ImageDiv.className = 'section4ImageP1';
                                section4Image.src = "./images/hollywood.jpg";
                                section4ImageDiv.appendChild(section4Image);
                                section4Div.appendChild(section4ImageDiv);
                                section4Div.appendChild(section4TextDiv);
                            } else if (d[section][imageObject].heading === "Beaches") {
                                section4TextDiv.className = 'section4TextP2';
                                section4ImageDiv.className = 'section4ImageP2';
                                section4Image.src = "./images/shoreline.jpg";
                                section4ImageDiv.appendChild(section4Image);
                                section4Div.appendChild(section4TextDiv);
                                section4Div.appendChild(section4ImageDiv);
                            }
                        }
                    }
                }
            }
        }
    }
);