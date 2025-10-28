document.getElementById('show-questions-btn').addEventListener('click', function() {
  const questions = document.getElementById('questions');
  if (questions.style.display === 'block') {
    questions.style.display = 'none';
    this.textContent = 'عرض الأسئلة';
  } else {
    questions.style.display = 'block';
    this.textContent = 'إخفاء الأسئلة';
  }
});

document.querySelectorAll('.category-header').forEach(header => {
  header.addEventListener('click', () => {
    const questionsDiv = header.nextElementSibling;
    if (questionsDiv.style.display === 'block') {
      questionsDiv.style.display = 'none';
    } else {
      questionsDiv.style.display = 'block';
    }
  });
});
