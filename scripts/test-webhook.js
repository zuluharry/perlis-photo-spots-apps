const url = 'http://localhost:3001/api/whatsapp';
const payload = {
    "Latitude": "6.5000",
    "Longitude": "100.2600",
    "Body": "Test dari Robot"
};

console.log(`Sending POST request to ${url}...`);

fetch(url, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
})
    .then(async response => {
        const data = await response.json();
        console.log('Status Code:', response.status);
        console.log('Response:', data);
    })
    .catch((error) => {
        console.error('Error:', error);
    });
