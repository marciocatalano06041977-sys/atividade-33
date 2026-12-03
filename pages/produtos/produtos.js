const containerPai = document.getElementById('lista-produtos');

const produtos = [
    {
        nome: 'Kit Thermo Red Fire',
        imagem: '../assets/thermo-red.jpg',
        alt: 'Thermo Red Fire',
        descricao: '2 Frasco hermético de 100g com moedor ajustável de cerâmica. Base de Pimenta Caiena, Páprica Defumada e Gengibre.',
        preco: 'R$ 169,69',
        link: '../cadastro/cadastro.html'
    },
    {
        nome: 'Kit Gold Curcuma Boost',
        imagem: '../assets/gold-curcuma.jpg',
        alt: 'Gold Curcuma Boost',
        descricao: '2 Frasco hermético de 100g com moedor ajustável de cerâmica. Potencialize sua imunidade e queima calórica diária.',
        preco: 'R$ 169,69',
        link: '../cadastro/cadastro.html'
    },
    {
        nome: 'Kit Green Herbal Fit',
        imagem: '../assets/green-herbal.jpg',
        alt: 'Green Herbal Fit',
        descricao: '2 Frasco hermético de 100g com moedor ajustável de cerâmica. Frescor de ervas finas e chá verde em pó.',
        preco: 'R$ 169,69',
        link: '../cadastro/cadastro.html'
    }
];

produtos.forEach((produto) => {
    containerPai.insertAdjacentHTML('beforeend', `
        <div class="item-produto">
            <img src="${produto.imagem}" alt="${produto.alt}">
            <h3>${produto.nome}</h3>
            <p>${produto.descricao}</p>
            <p class="preco">${produto.preco}</p>
            <a href="${produto.link}" style="background:#e67e22; color:#fff; padding:0.5rem; text-align:center; text-decoration:none; border-radius:4px; font-weight:bold;">Comprar</a>
        </div>
    `);
});