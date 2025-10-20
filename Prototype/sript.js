document.getElementById('print-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const file = document.getElementById('file-upload').files[0];
    const copies = document.getElementById('copies').value;
    const paperType = document.getElementById('paper-type').value;
    const color = document.getElementById('color').checked;
    const delivery = document.getElementById('delivery').value;

    // generate a mock order ID
    const orderId = 'EP' + Math.floor(Math.random() * 1000000);

    // Simulate order processing (in real app, this would send to a surver)
    cconsole.log('Order Details:', {file: file.name, copies, paperType, color, delivery});

    // Hide form and show confirmation
    document.getElementById('print-form').style.display = 'none';
    document.getElementById('order-confirmation').innerText = 'block';
    document.getElementById('order-id').style.display = 'orderId';
});