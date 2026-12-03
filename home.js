// PictoMotion hero: switch skill and level to show each pictorial sequence.
(function () {
  var root = document.getElementById('match');
  if (!root) return;
  var img = document.getElementById('match-img');
  var cap = document.getElementById('match-cap');
  var num = document.getElementById('match-num');
  var name = document.getElementById('match-name');
  var desc = document.getElementById('match-desc');
  var skills = { hop: 'Hopping', strike: 'Striking' };
  var levels = {
    1: ['Initial', 'The earliest pattern a child shows for this skill.'],
    2: ['Emerging', 'Some key features are appearing, but not consistently.'],
    3: ['Refining', 'Most of the proficient pattern, with a few pieces missing.'],
    4: ['Proficient', 'The proficient pattern for this skill.']
  };
  var state = { skill: 'hop', level: 4 };

  function render() {
    img.src = 'images/rubric/' + state.skill + '-' + state.level + '.png';
    img.alt = skills[state.skill] + ', level ' + state.level + ' drawing sequence';
    cap.className = 'match-cap l' + state.level;
    num.textContent = state.level;
    name.textContent = 'Level ' + state.level + ' · ' + levels[state.level][0];
    desc.textContent = levels[state.level][1];
    root.querySelectorAll('[data-skill]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.skill === state.skill)); });
    root.querySelectorAll('[data-l]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.l === state.level)); });
  }

  // Preload so switching is instant.
  ['hop', 'strike'].forEach(function (s) { for (var i = 1; i <= 4; i++) { new Image().src = 'images/rubric/' + s + '-' + i + '.png'; } });

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.skill) state.skill = b.dataset.skill;
    if (b.dataset.l) state.level = +b.dataset.l;
    render();
  });
})();
