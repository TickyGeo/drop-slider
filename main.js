let items = document.querySelectorAll('.slider .list .item');
let screen = document.querySelector('.slider .screen');

let cur;
let sec;

const drag = x => {
    for (let i = 0; i < items.length; i++) {
        if (x) {
            items[i].draggable = true;
            items[i].style = null;
            items[i].firstElementChild.style = null;
        }
        items[i].ondragstart = () => {
            items[i].style.borderRadius = "20%";
            items[i].firstElementChild.style.scale = 1.3;
            cur = items[i];
        };
        items[i].ondragend = () => {
            items[i].style.borderRadius = null;
            items[i].firstElementChild.style.scale = null;
        };
    };
};

drag();

screen.ondragover = () => {
    sec = screen.firstElementChild;
    screen.firstElementChild.firstElementChild.style.scale = 1.3;
    screen.firstElementChild.firstElementChild.style.filter = 'brightness(1.5)';
    return false;
};

screen.ondragleave = () => {
    screen.firstElementChild.firstElementChild.style.scale = null;

};

screen.ondrop = () => {
    cur.parentElement.append(sec);
    screen.append(cur);
    screen = document.querySelector('.slider .screen');
    screen.firstElementChild.draggable = false;
    screen.firstElementChild.firstElementChild.style.scale = null;
    items = document.querySelectorAll('.slider .list :is(.item, .display)');

    drag(true);
};