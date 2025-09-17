// Dados iniciais

let dados = {
    funcionarios: [
        { id: 1, nome: "João Silva", cargo: "Garçom", salario: 1500, telefone: "(11) 9999-9999" },
        { id: 2, nome: "Maria Santos", cargo: "Cozinheira", salario: 2000, telefone: "(11) 8888-8888" }
    ],
    menu: [
        { id: 1, nome: "Pizza Margherita", preco: 45.90, categoria: "Pizzas", ingredientes: "Molho, mussarela, manjericão" },
        { id: 2, nome: "Hambúrguer Artesanal", preco: 32.50, categoria: "Lanches", ingredientes: "Carne, queijo, alface" }
    ],
    bebidas: [
        { id: 1, nome: "Refrigerante", preco: 8.00, categoria: "Não Alcoólica", tamanho: "350ml" },
        { id: 2, nome: "Cerveja", preco: 12.00, categoria: "Alcoólica", tamanho: "600ml" }
    ],
    vendas: []
};

// Carregar dados do localStorage
function carregarDados() {
    const saved = localStorage.getItem('restauranteData');
    if (saved) {
        dados = JSON.parse(saved);
    }
}

// Salvar dados no localStorage
function salvarDados() {
    localStorage.setItem('restauranteData', JSON.stringify(dados));
}

// Mostrar página
function showPage(pageId) {
    document.getElementById('page-title').textContent = getPageTitle(pageId);
    
    switch(pageId) {
        // CADASTROS
        case 'cadastro-funcionarios':
            showCadastroFuncionarios();
            break;
        case 'cadastro-menu':
            showCadastroMenu();
            break;
        case 'cadastro-bebidas':
            showCadastroBebidas();
            break;
            
        // CONSULTAS
        case 'consulta-funcionarios':
            showConsultaFuncionarios();
            break;
        case 'consulta-menu':
            showConsultaMenu();
            break;
        case 'consulta-bebidas':
            showConsultaBebidas();
            break;
            
        // RELATÓRIOS
        case 'relatorio-vendas':
            showRelatorioVendas();
            break;
        case 'relatorio-estoque':
            showRelatorioEstoque();
            break;
        case 'relatorio-financeiro':
            showRelatorioFinanceiro();
            break;
    }
}

function getPageTitle(pageId) {
    const titles = {
        'cadastro-funcionarios': 'Cadastro de Funcionários',
        'cadastro-menu': 'Cadastro de Menu',
        'cadastro-bebidas': 'Cadastro de Bebidas',
        'consulta-funcionarios': 'Consulta de Funcionários',
        'consulta-menu': 'Consulta de Menu',
        'consulta-bebidas': 'Consulta de Bebidas',
        'relatorio-vendas': 'Relatório de Vendas',
        'relatorio-estoque': 'Relatório de Estoque',
        'relatorio-financeiro': 'Relatório Financeiro'
    };
    return titles[pageId] || 'Sistema de Restaurante';
}

// ========== TELAS DE CADASTRO ==========

function showCadastroFuncionarios() {
    const html = `
        <h2>👥 Cadastrar Funcionário</h2>
        <form onsubmit="cadastrarFuncionario(event)">
            <div class="form-group">
                <label>Nome:</label>
                <input type="text" required>
            </div>
            <div class="form-group">
                <label>Cargo:</label>
                <select required>
                    <option value="">Selecione...</option>
                    <option value="Garçom">Garçom</option>
                    <option value="Cozinheiro">Cozinheiro</option>
                    <option value="Atendente">Atendente</option>
                </select>
            </div>
            <div class="form-group">
                <label>Salário:</label>
                <input type="number" step="0.01" required>
            </div>
            <div class="form-group">
                <label>Telefone:</label>
                <input type="tel" required>
            </div>
            <div class="form-actions">
                <button type="submit" class="btn btn-success">Salvar</button>
                <button type="button" class="btn btn-secondary" onclick="showPage('consulta-funcionarios')">
                    Cancelar
                </button>
            </div>
        </form>
    `;
    document.getElementById('page-content').innerHTML = html;
}

function cadastrarFuncionario(event) {
    event.preventDefault();
    const form = event.target;
    const novoFuncionario = {
        id: dados.funcionarios.length + 1,
        nome: form[0].value,
        cargo: form[1].value,
        salario: parseFloat(form[2].value),
        telefone: form[3].value
    };
    
    dados.funcionarios.push(novoFuncionario);
    salvarDados();
    alert('Funcionário cadastrado com sucesso!');
    showPage('consulta-funcionarios');
}

function showCadastroMenu() {
    const html = `
        <h2>🍽️ Cadastrar Item do Menu</h2>
        <form onsubmit="cadastrarItemMenu(event)">
            <div class="form-group">
                <label>Nome do Item:</label>
                <input type="text" required>
            </div>
            <div class="form-group">
                <label>Preço:</label>
                <input type="number" step="0.01" required>
            </div>
            <div class="form-group">
                <label>Categoria:</label>
                <select required>
                    <option value="">Selecione...</option>
                    <option value="Pizzas">Pizzas</option>
                    <option value="Lanches">Lanches</option>
                    <option value="Pratos">Pratos Principais</option>
                    <option value="Sobremesas">Sobremesas</option>
                </select>
            </div>
            <div class="form-group">
                <label>Ingredientes:</label>
                <textarea rows="3"></textarea>
            </div>
            <div class="form-actions">
                <button type="submit" class="btn btn-success">Salvar</button>
                <button type="button" class="btn btn-secondary" onclick="showPage('consulta-menu')">
                    Cancelar
                </button>
            </div>
        </form>
    `;
    document.getElementById('page-content').innerHTML = html;
}

function cadastrarItemMenu(event) {
    event.preventDefault();
    const form = event.target;
    const novoItem = {
        id: dados.menu.length + 1,
        nome: form[0].value,
        preco: parseFloat(form[1].value),
        categoria: form[2].value,
        ingredientes: form[3].value
    };
    
    dados.menu.push(novoItem);
    salvarDados();
    alert('Item do menu cadastrado com sucesso!');
    showPage('consulta-menu');
}

function showCadastroBebidas() {
    const html = `
        <h2>🥤 Cadastrar Bebida</h2>
        <form onsubmit="cadastrarBebida(event)">
            <div class="form-group">
                <label>Nome da Bebida:</label>
                <input type="text" required>
            </div>
            <div class="form-group">
                <label>Preço:</label>
                <input type="number" step="0.01" required>
            </div>
            <div class="form-group">
                <label>Categoria:</label>
                <select required>
                    <option value="">Selecione...</option>
                    <option value="Alcoólica">Alcoólica</option>
                    <option value="Não Alcoólica">Não Alcoólica</option>
                    <option value="Sucos">Sucos</option>
                    <option value="Chás">Chás</option>
                </select>
            </div>
            <div class="form-group">
                <label>Tamanho:</label>
                <input type="text" required placeholder="Ex: 350ml, 600ml, 1L">
            </div>
            <div class="form-actions">
                <button type="submit" class="btn btn-success">Salvar</button>
                <button type="button" class="btn btn-secondary" onclick="showPage('consulta-bebidas')">
                    Cancelar
                </button>
            </div>
        </form>
    `;
    document.getElementById('page-content').innerHTML = html;
}

function cadastrarBebida(event) {
    event.preventDefault();
    const form = event.target;
    const novaBebida = {
        id: dados.bebidas.length + 1,
        nome: form[0].value,
        preco: parseFloat(form[1].value),
        categoria: form[2].value,
        tamanho: form[3].value
    };
    
    dados.bebidas.push(novaBebida);
    salvarDados();
    alert('Bebida cadastrada com sucesso!');
    showPage('consulta-bebidas');
}

// ========== TELAS DE CONSULTA ==========

function showConsultaFuncionarios() {
    const html = `
        <h2>👥 Funcionários Cadastrados</h2>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Cargo</th>
                        <th>Salário</th>
                        <th>Telefone</th>
                    </tr>
                </thead>
                <tbody>
                    ${dados.funcionarios.map(func => `
                        <tr>
                            <td>${func.id}</td>
                            <td>${func.nome}</td>
                            <td>${func.cargo}</td>
                            <td>R$ ${func.salario.toFixed(2)}</td>
                            <td>${func.telefone}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        <div class="form-actions">
            <button class="btn btn-primary" onclick="showPage('cadastro-funcionarios')">
                ➕ Novo Funcionário
            </button>
        </div>
    `;
    document.getElementById('page-content').innerHTML = html;
}

function showConsultaMenu() {
    const html = `
        <h2>🍽️ Cardápio</h2>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Preço</th>
                        <th>Categoria</th>
                        <th>Ingredientes</th>
                    </tr>
                </thead>
                <tbody>
                    ${dados.menu.map(item => `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.nome}</td>
                            <td>R$ ${item.preco.toFixed(2)}</td>
                            <td>${item.categoria}</td>
                            <td>${item.ingredientes}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        <div class="form-actions">
            <button class="btn btn-primary" onclick="showPage('cadastro-menu')">
                ➕ Novo Item
            </button>
        </div>
    `;
    document.getElementById('page-content').innerHTML = html;
}

function showConsultaBebidas() {
    const html = `
        <h2>🥤 Bebidas</h2>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Preço</th>
                        <th>Categoria</th>
                        <th>Tamanho</th>
                    </tr>
                </thead>
                <tbody>
                    ${dados.bebidas.map(bebida => `
                        <tr>
                            <td>${bebida.id}</td>
                            <td>${bebida.nome}</td>
                            <td>R$ ${bebida.preco.toFixed(2)}</td>
                            <td>${bebida.categoria}</td>
                            <td>${bebida.tamanho}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        <div class="form-actions">
            <button class="btn btn-primary" onclick="showPage('cadastro-bebidas')">
                ➕ Nova Bebida
            </button>
        </div>
    `;
    document.getElementById('page-content').innerHTML = html;
}

// ========== TELAS DE RELATÓRIOS ==========

function showRelatorioVendas() {
    const totalVendas = 1250.80;
    const html = `
        <h2>💰 Relatório de Vendas</h2>
        <div class="card">
            <h3>Resumo do Dia</h3>
            <p><strong>Total de Vendas:</strong> R$ ${totalVendas.toFixed(2)}</p>
            <p><strong>Número de Pedidos:</strong> 42</p>
           
        </div>
        
        <div class="card">
            <h3>Produtos Mais Vendidos</h3>
            <ol>
            <br>
                <li>Pizza Margherita - 15 unidades</li>
                <li>Hambúrguer Artesanal - 12 unidades</li>
                <li>Cerveja - 20 unidades</li>
            </ol>
        </div>
    `;
    document.getElementById('page-content').innerHTML = html;
}

function showRelatorioEstoque() {
    const html = `
        <h2>📦 Relatório de Estoque</h2>
        <div class="card">
            <h3>Itens do Menu</h3>
            <p>Total de itens: ${dados.menu.length}</p>
            <p>Por categoria:</p>
            <ul>
            <br>
                <li>Pizzas: ${dados.menu.filter(item => item.categoria === 'Pizzas').length}</li>
                <li>Lanches: ${dados.menu.filter(item => item.categoria === 'Lanches').length}</li>
                <li>Bebidas: ${dados.bebidas.length}</li>
            </ul>
        </div>
    `;
    document.getElementById('page-content').innerHTML = html;
}

function showRelatorioFinanceiro() {
    const totalFolha = dados.funcionarios.reduce((sum, func) => sum + func.salario, 0);
    const html = `
        <h2>💵 Relatório Financeiro</h2>
        <div class="card">
            <h3>Folha de Pagamento</h3>
            <p><strong>Total:</strong> R$ ${totalFolha.toFixed(2)}</p>
            <p><strong>Funcionários:</strong> ${dados.funcionarios.length}</p>
        </div>
        
        <div class="card">
            <h3>Preços Médios</h3>
            <p><strong>Menu:</strong> R$ ${(dados.menu.reduce((sum, item) => sum + item.preco, 0) / dados.menu.length).toFixed(2)}</p>
            <p><strong>Bebidas:</strong> R$ ${(dados.bebidas.reduce((sum, bebida) => sum + bebida.preco, 0) / dados.bebidas.length).toFixed(2)}</p>
        </div>
    `;
    document.getElementById('page-content').innerHTML = html;
}

// Inicializar
carregarDados();