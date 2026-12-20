// Reweight the two synthetic groups. The observed counts stay fixed.
export function initialize() {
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
