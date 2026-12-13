const numerals = ["I", "II", "IV", "V", "VI", "VII", "VIII"]; 

if (courseArea) {
    COURSE.forEach(function (course, i) {

    courseNav.innerHTML += `<a href="#${course.id}">${course.short}</a>`;
        
    let topics = "";
    course.topics.forEach(function (topic) {
    topics += `<li><div><strong>${topic.title}</strong><span>${topic.text}</span></div></li>`;
    });
    });
}