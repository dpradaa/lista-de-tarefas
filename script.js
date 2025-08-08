let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

function atualizarTarefas() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

function exibirTarefas() {
    const lista = document.getElementById('listaTarefas');
    lista.innerHTML = '';
    tarefas.forEach((tarefa, index) => {
        const li = document.createElement('li');
        li.textContent = tarefa.descricao;
        if (tarefa.completa) li.classList.add('completa');

        // Marcar como completa ao clicar
        li.onclick = () => {
            tarefa.completa = !tarefa.completa;
            atualizarTarefas();
            exibirTarefas();
        };

        // Botão Editar
        const btnEditar = document.createElement('button');
        btnEditar.textContent = 'Editar';
        btnEditar.onclick = (e) => {
            e.stopPropagation();
            const novaDescricao = prompt('Novo nome da tarefa:', tarefa.descricao);
            if (novaDescricao && novaDescricao.trim() !== '') {
                tarefa.descricao = novaDescricao;
                atualizarTarefas();
                alert('Tarefa editada com sucesso!');
            } else {
                alert('Erro: tarefa não pode ser vazia!');
            }
            exibirTarefas();
        };

        // Botão Excluir
        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir';
        btnExcluir.onclick = (e) => {
            e.stopPropagation();
            tarefas.splice(index, 1);
            atualizarTarefas();
            exibirTarefas();
        };

        li.appendChild(btnEditar);
        li.appendChild(btnExcluir);
        lista.appendChild(li);
    });
}

function adicionarTarefa() {
    const input = document.getElementById('tarefaInput');
    if (input.value.trim() === '') {
        alert('Erro: tarefa não pode ser vazia!');
        return;
    }
    tarefas.push({ descricao: input.value, completa: false });
    atualizarTarefas();
    input.value = '';
    alert('Tarefa adicionada com sucesso!');
    exibirTarefas();
}

function limparTarefas() {
    if (confirm('Tem certeza que deseja excluir todas as tarefas?')) {
        tarefas = [];
        atualizarTarefas();
        exibirTarefas();
        alert('Todas as tarefas foram removidas!');
    }
}

exibirTarefas();
