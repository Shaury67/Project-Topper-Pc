(function () {
  'use strict';

  function explanationSteps(question, lesson) {
    const text = (String(lesson?.title || '') + ' ' + String(question?.q || '')).toLowerCase();

    if (/percent|percentage|fraction|decimal/.test(text)) {
      return {
        topic: 'Fractions and percentages',
        steps: [
          'Identify the whole amount and the fraction or percentage being asked about.',
          'Convert a percentage to a fraction over 100, or convert the fraction to a decimal or percentage if that helps.',
          'To find a part, multiply the whole by the fraction. For a percentage change, find the change first and then add or subtract it as requested.',
          'Check that the result is a sensible part of the whole and include the requested unit.'
        ]
      };
    }

    if (/ratio|proportion|unit rate|scale|cost of .* (book|pen|notebook|item)|workers/.test(text)) {
      return {
        topic: 'Ratios and proportional reasoning',
        steps: [
          'Identify the two quantities and decide whether they change in the same or opposite direction.',
          'For a unit-rate question, divide the known total by its quantity. For a ratio split, add the ratio parts first.',
          'Scale the unit rate or each ratio part by the same factor to match the amount in the question.',
          'Check that the quantities remain proportional and that the answer has the correct unit.'
        ]
      };
    }

    if (/pythag|hypotenuse|right triangle|right-angled|diagonal/.test(text)) {
      return {
        topic: 'Right triangles and the Pythagorean theorem',
        steps: [
          'Confirm that the triangle is right-angled. The hypotenuse is the side opposite the right angle.',
          'Write a² + b² = c², where c is the hypotenuse, and substitute the known side lengths.',
          'Rearrange to find the unknown side, then take the square root if you have found its square.',
          'Check that the hypotenuse is the longest side and state the answer in the requested units.'
        ]
      };
    }

    if (/density|mass|volume|population|inhabitants|km²|area/.test(text)) {
      return {
        topic: /population|inhabitants|km²/.test(text) ? 'Population density' : 'Density',
        steps: [
          'Identify the total amount and the space or area it occupies.',
          'Use density = mass ÷ volume, or population density = population ÷ area.',
          'Substitute the values, keeping the units consistent, and divide.',
          'Check the result uses units per volume or per area, as appropriate.'
        ]
      };
    }

    if (/reflection|mirror|angle of incidence|angle of reflection|ray/.test(text)) {
      return {
        topic: 'Reflection of light',
        steps: [
          'Identify the normal: the imaginary line perpendicular to the mirror at the point where the ray hits.',
          'Use the law of reflection: the angle of incidence equals the angle of reflection, measured from the normal.',
          'If an angle is given from the mirror surface, convert it using 90° before applying the law.',
          'Read carefully whether the question asks for one angle or the angle between the two rays.'
        ]
      };
    }

    return {
      topic: lesson?.title || 'Understanding the question',
      steps: [
        'Underline the command word and identify exactly what the question asks you to find or explain.',
        'Pick out the relevant facts, keywords, or evidence in the question.',
        'Recall the matching idea from this chapter and connect it to those facts.',
        'Work through the reasoning in a clear order, then check that your response answers the question directly.'
      ]
    };
  }

  function addText(parent, tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    parent.appendChild(element);
    return element;
  }

  function showExplanation(index) {
    const exam = typeof examRun === 'undefined' ? null : examRun;
    const item = exam?.q?.[index];
    if (!exam || exam.mode !== 'practice' || !item || !exam.practiceAnswers?.[index]) return;

    const card = document.getElementById('pt-q-' + index);
    const button = card?.querySelector('.pt-explain-button');
    const panel = card?.querySelector('.pt-explanation');
    if (!button || !panel) return;

    if (!panel.hidden) {
      panel.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      return;
    }

    if (!panel.dataset.ready) {
      const lesson = typeof lessons === 'undefined' ? null : lessons[item.i];
      const details = explanationSteps(item, lesson);
      panel.replaceChildren();
      addText(panel, 'h4', 'Concept: ' + details.topic);
      if (lesson?.notes) addText(panel, 'p', lesson.notes);
      addText(panel, 'h4', 'How to solve this type');
      const steps = document.createElement('ol');
      details.steps.forEach((step) => addText(steps, 'li', step));
      panel.appendChild(steps);
      if (lesson?.revision) addText(panel, 'p', 'Quick revision: ' + lesson.revision);
      addText(panel, 'p', 'Model answer: ' + item.a);
      panel.dataset.ready = 'true';
    }

    panel.hidden = false;
    button.setAttribute('aria-expanded', 'true');
  }

  function addExplainButton(index) {
    const card = document.getElementById('pt-q-' + index);
    if (!card || card.querySelector('.pt-explain-button')) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pt-explain-button soft';
    button.textContent = 'Explain Concept';
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', 'pt-explanation-' + index);
    button.addEventListener('click', () => showExplanation(index));

    const panel = document.createElement('div');
    panel.id = 'pt-explanation-' + index;
    panel.className = 'pt-explanation';
    panel.hidden = true;

    const feedback = card.querySelector('.pt-fb');
    if (feedback) feedback.insertAdjacentElement('afterend', button);
    else card.appendChild(button);
    button.insertAdjacentElement('afterend', panel);
  }

  const previousPracticePick = window.ptPracticePick;
  window.ptPracticePick = function (index, optionIndex) {
    previousPracticePick(index, optionIndex);
    if (typeof examRun !== 'undefined' && examRun.mode === 'practice' && examRun.practiceAnswers?.[index]) {
      addExplainButton(index);
    }
  };

  const style = document.createElement('style');
  style.textContent = '.pt-explain-button{margin-top:12px}.pt-explanation{margin-top:12px;padding:16px;border-radius:14px;background:#f4f0ff;border:1px solid #e1d8ff}.pt-explanation h4{margin:8px 0}.pt-explanation p{margin:8px 0}.pt-explanation ol{padding-left:24px}.pt-explanation li{margin:7px 0;line-height:1.55}';
  document.head.appendChild(style);
})();
