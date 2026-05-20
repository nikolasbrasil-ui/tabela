const form = document.getElementById('productForm');
const productList = document.getElementById('productList');

form.addEventListener('submit', function(event) {

    event.preventDefault();

    const name = document.getElementById('name').value;
    const category = document.getElementById('category').value;
    const price = document.getElementById('price').value;

    if(name === '' || category === '' || price === '') {
        alert('Preencha todos os campos!');
        return;
    }

    const productCard = document.createElement('div');
    productCard.classList.add('product-card');

    productCard.innerHTML = `
        <h3>${name}</h3>
        <p><strong>Categoria:</strong> ${category}</p>
        <p><strong>Preço:</strong> R$ ${price}</p>
    `;

    productList.appendChild(productCard);

    form.reset();
});