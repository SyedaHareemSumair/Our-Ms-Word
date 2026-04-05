function boldText() {
  document.execCommand('bold');
  document.querySelector('.bold').classList.toggle('active');
}

function italicText() {
  document.execCommand('italic');
  document.querySelector('.italic').classList.toggle('active');
}

function smallFont() {
  document.execCommand('fontSize', false, '2');
  document.querySelector('.small-font').classList.toggle('active');
}

function largeFont() {
  document.execCommand('fontSize', false, '5');
  document.querySelector('.large_font').classList.toggle('active');
}

function clr(color, el) {
  var sel = window.getSelection();
  if (!sel.rangeCount) return;
  var range = sel.getRangeAt(0);
  var span = document.createElement('span');
  span.style.color = color;
  range.surroundContents(span);
  sel.removeAllRanges();

  document.querySelectorAll('.dot').forEach(function(dot) {
    dot.classList.remove('active');
  });
  el.classList.add('active');
}