function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5XKaaUv5ZMT":
        Script1();
        break;
      case "5tLl6YWKsNh":
        Script2();
        break;
      case "5XJvt64qScb":
        Script3();
        break;
      case "6eXXilNxQBs":
        Script4();
        break;
      case "6ML4bPCPRQN":
        Script5();
        break;
      case "5VcifpzHlXs":
        Script6();
        break;
      case "6jY5QPpU9fx":
        Script7();
        break;
      case "6AMZXtJn9EB":
        Script8();
        break;
      case "6PwymPQ7toZ":
        Script9();
        break;
      case "6hluUVb1Al5":
        Script10();
        break;
      case "5XOKRCSkzwo":
        Script11();
        break;
      case "66X7SHSSWmM":
        Script12();
        break;
      case "5dlQYUvGwvj":
        Script13();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  const target = object('6AcBnH24Uzb');
const duration = 750;
const easing = 'ease-out';
const id = '5odhm4RTcLc';
const shakeAmount = 5;
player.addForTriggers(
id,
target.animate(
[ {translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('62Uzr8x69up');
const duration = 750;
const easing = 'ease-out';
const id = '6WQgfEYtZRG';
const shakeAmount = 5;
player.addForTriggers(
id,
target.animate(
[ {translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('68OOiwjXj4k');
const duration = 750;
const easing = 'ease-out';
const id = '6X8ooyA37rF';
const shakeAmount = 5;
player.addForTriggers(
id,
target.animate(
[ {translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('63fQUiFdJV0');
const duration = 750;
const easing = 'ease-out';
const id = '5vbUfeCCzFk';
const shakeAmount = 5;
player.addForTriggers(
id,
target.animate(
[ {translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function()
{
  player.once(() => {
const target = object('6k9CaG0kYno');
const duration = 750;
const easing = 'ease-out';
const id = '69ydk4mWF3V';
const growAmount = 0.1;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script6 = function()
{
  const target = object('6k9CaG0kYno');
const duration = 750;
const easing = 'ease-out';
const id = '6il52CcO9MA';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script7 = function()
{
  const target = object('6k9CaG0kYno');
const duration = 750;
const easing = 'ease-out';
const id = '69ydk4mWF3V';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script8 = function()
{
  player.once(() => {
const target = object('5sKxHGzAl6e');
const duration = 1000;
const easing = 'ease-out';
const id = '6EWxz6gAhMJ';
const growAmount = 0.2;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script9 = function()
{
  const target = object('5sKxHGzAl6e');
const duration = 750;
const easing = 'ease-out';
const id = '6eHden56les';
const shrinkAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script10 = function()
{
  const target = object('5sKxHGzAl6e');
const duration = 1000;
const easing = 'ease-out';
const id = '6EWxz6gAhMJ';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
