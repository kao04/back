console.log('Client script loaded');

fetch('http://localhost:3000/api/message')
    .then(response => response.json())
    .then(data => {
        console.log('Data received:', data);
        const outputDiv = document.getElementById('output');
        outputDiv.textContent = data.message;
    })
    .catch(error => {
        console.error('Error fetching message:', error);
        document.getElementById('output').textContent = "Error connecting to backend.";
    });
