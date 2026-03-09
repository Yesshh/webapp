document.addEventListener('DOMContentLoaded', () => {
  const apiBtn = document.getElementById('apiBtn');
  const responseDiv = document.getElementById('response');

  apiBtn.addEventListener('click', async () => {
    try {
      const response = await fetch('/api/hello');
      const data = await response.json();
      
      responseDiv.textContent = data.message;
      responseDiv.classList.add('show');
    } catch (error) {
      responseDiv.textContent = 'Error fetching data: ' + error.message;
      responseDiv.classList.add('show');
      console.error('Error:', error);
    }
  });
});
