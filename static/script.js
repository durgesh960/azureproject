function fetchHello() {
    fetch('/api/hello')
        .then(response => response.json())
        .then(data => {
            const responseDiv = document.getElementById('response');
            responseDiv.innerHTML = `<p><strong>Response:</strong> ${data.message}</p>`;
            responseDiv.classList.add('show');
        })
        .catch(error => {
            console.error('Error:', error);
            const responseDiv = document.getElementById('response');
            responseDiv.innerHTML = '<p style="color: red;">Error fetching data</p>';
            responseDiv.classList.add('show');
        });
}
