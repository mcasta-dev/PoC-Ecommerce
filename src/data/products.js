const products = [
  {
    id: 1,
    name: "Notebook Pro X15",
    price: 4999.99,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    description: "Notebook de alto desempenho com processador de última geração, 16GB de RAM e SSD de 512GB."
  },
  {
    id: 2,
    name: "Smartphone Ultra 5G",
    price: 3299.99,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    description: "Smartphone com tela AMOLED de 6.7 polegadas, câmera de 108MP e conectividade 5G."
  },
  {
    id: 3,
    name: "Headphone Noise Cancel",
    price: 899.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    description: "Fone de ouvido sem fio com cancelamento ativo de ruído e bateria de até 30 horas."
  },
  {
    id: 4,
    name: "Smartwatch Active",
    price: 1299.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    description: "Relógio inteligente com monitoramento cardíaco, GPS e resistência à água."
  },
  {
    id: 5,
    name: "Monitor Gamer 27''",
    price: 1799.99,
    image: "https://images.unsplash.com/photo-1666771409964-4656b1099ccb?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Monitor Full HD de 27 polegadas com taxa de atualização de 165Hz."
  },
  {
    id: 6,
    name: "Teclado Mecânico RGB",
    price: 349.99,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae",
    description: "Teclado mecânico com iluminação RGB personalizável e switches de alta durabilidade."
  },
  {
    id: 7,
    name: "Mouse Gamer Precision",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db",
    description: "Mouse gamer ergonômico com sensor óptico de alta precisão e 8 botões programáveis."
  },
  {
    id: 8,
    name: "Tablet Vision 11",
    price: 2199.99,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0",
    description: "Tablet com tela de 11 polegadas, 128GB de armazenamento e suporte para caneta digital."
  },
  {
    id: 9,
    name: "Caixa de Som Bluetooth Max",
    price: 599.99,
    image: "https://images.unsplash.com/photo-1665672629999-0994c3f052a9?q=80&w=883&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: "Caixa de som portátil com áudio estéreo potente e autonomia de até 20 horas."
  }
];

export function getProducts(){
    return products
}

export function getProductById(id){
  return products.find((p)=> p.id === Number(id))

}