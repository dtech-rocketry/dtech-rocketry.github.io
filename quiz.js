document.querySelectorAll('.quiz').forEach(function (quiz) {
  var button = quiz.querySelector('.quiz-check');
  var result = quiz.querySelector('.quiz-result');
  var explain = quiz.querySelector('.quiz-explain');

  button.addEventListener('click', function () {
    var selected = quiz.querySelector('input[type="radio"]:checked');
    result.hidden = false;

    if (!selected) {
      result.textContent = 'Pick an answer first.';
      result.className = 'quiz-result';
      return;
    }

    var correct = selected.value === quiz.dataset.answer;
    result.textContent = correct ? 'Correct.' : 'Not quite.';
    result.className = 'quiz-result ' + (correct ? 'correct' : 'incorrect');

    if (explain) {
      explain.hidden = false;
    }
  });
});
