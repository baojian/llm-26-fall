// Reweight the two synthetic groups. The observed counts stay fixed.
export function initialize() {
  initializeGrades();
  initializeRatings('proposal');
  initializeRatings('progress');
  const share = document.getElementById('missing-share');
  const label = document.getElementById('mix-label');
  const scores = document.getElementById('mix-scores');

  function update(percent) {
    share.value = percent;
    label.textContent = `${percent}%`;
    const m = percent / 100;
    const rate = (present, missing) => 100 * ((1 - m) * present / 30 + m * missing / 10);
    const one = rate(22, 9);
    const three = rate(26, 5);
    const delta = three - one;
    const result = Math.abs(delta) < 0.001 ? 'Tie'
      : `${delta > 0 ? '+' : '−'}${Math.abs(delta).toFixed(1)} points`;
    scores.textContent = `One passage ${one.toFixed(1)}% · Three passages ${three.toFixed(1)}% · ${result}`;
  }

  share.addEventListener('input', () => update(Number(share.value)));
  document.getElementById('mix-low').addEventListener('click', () => update(10));
  document.getElementById('mix-high').addEventListener('click', () => update(50));
  document.getElementById('mix-form').addEventListener('reset', () => update(25));
  update(25);
}

function initializeGrades() {
  const form = document.getElementById('grade-form');
  const output = document.getElementById('grade-output');
  const fields = [...form.querySelectorAll('input')];

  function updateGrade() {
    if (!form.checkValidity()) {
      output.value = 'Enter 11 scores from 0 to 100 (up to 2 decimals).';
      return;
    }
    // Keep hundredths as integers. The 5- and 3-score means cannot tie at half a cent.
    const mark = name => Math.round(100 * form.elements.namedItem(name).valueAsNumber);
    const mean = names => Math.round(names.reduce((sum, name) => sum + mark(name), 0) / names.length);
    const quizzes = mean(['q1', 'q2', 'q3', 'q4', 'q5']);
    const assignments = mean(['a1', 'a2', 'a3']);
    const weighted = 10 * quizzes + 45 * assignments + 5 * mark('proposal')
      + 5 * mark('progress') + 35 * mark('final');
    // Round the total to two decimals, with exact halfway ties going to even.
    const lower = Math.floor(weighted / 100);
    const hundredths = weighted % 100 === 50 ? lower + lower % 2 : Math.round(weighted / 100);
    output.value = 'Course grade  ' + (hundredths / 100).toFixed(2) + ' / 100';
  }

  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', updateGrade);
  form.addEventListener('reset', () => queueMicrotask(updateGrade));
  for (const field of fields) {
    field.addEventListener('keydown', event => event.stopPropagation());
  }
  updateGrade();
}

// Ratings already use the final 5–10 scale. Keep weighted marks in tenths.
function initializeRatings(stage) {
  const form = document.getElementById(stage + '-form');
  const fields = [...form.querySelectorAll('select')];
  const output = document.getElementById(stage + '-output');

  function updateRatings() {
    let tenths = 0;
    for (const field of fields) {
      const maximum = Number(field.dataset.max);
      const item = maximum * Number(field.value);
      field.nextElementSibling.textContent = (item / 10) + ' / ' + maximum;
      tenths += item;
    }
    const grade = Math.floor((tenths + 5) / 10);
    output.value = (tenths / 10) + ' points → ' + grade + ' / 100 → '
      + (grade / 20).toFixed(2) + ' course points';
  }

  form.addEventListener('change', updateRatings);
  form.addEventListener('reset', () => queueMicrotask(updateRatings));
  form.addEventListener('submit', event => event.preventDefault());
  for (const field of fields) field.addEventListener('keydown', event => event.stopPropagation());
  updateRatings();
}
