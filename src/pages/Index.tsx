import { useState } from 'react'
import { useTasks } from '../hooks/useTasks'
import type { Task } from '../types/task'

export default function Index() {
  const { tasks, isLoading, createTask, updateTask, deleteTask } = useTasks()

  // estado para criação
  const [titulo, setTitulo] = useState('')
  const [descricao, setDescricao] = useState('')
  const [prazo, setPrazo] = useState('')

  // estado para edição
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  if (isLoading) return <p>Carregando tarefas...</p>

  function handleCreate() {
    if (!titulo || !prazo) {
      alert('Título e prazo são obrigatórios')
      return
    }

    createTask({
      titulo,
      descricao,
      prazoFinal: prazo,
      concluido: false
    })

    setTitulo('')
    setDescricao('')
    setPrazo('')
  }

  function handleSaveEdit() {
    if (!editingTask) return

    updateTask(editingTask.id, {
      titulo: editingTask.titulo,
      descricao: editingTask.descricao,
      prazoFinal: editingTask.prazoFinal,
      concluido: editingTask.concluido // 🔥 ESSENCIAL
    })

    setEditingTask(null)
  }

  return (
    <div className="container">
      <h1>TaskFlow</h1>

      {/* CRIAR TAREFA */}
      <div className="card">
        <input
          placeholder="Título"
          value={titulo}
          onChange={e => setTitulo(e.target.value)}
        />

        <textarea
          placeholder="Descrição"
          value={descricao}
          onChange={e => setDescricao(e.target.value)}
        />

        <input
          type="date"
          value={prazo}
          onChange={e => setPrazo(e.target.value)}
        />

        <button onClick={handleCreate}>Adicionar</button>
      </div>

      {/* LISTA */}
      {tasks.map(task => (
        <div className="card" key={task.id}>
          {editingTask?.id === task.id ? (
            <>
              <input
                value={editingTask.titulo}
                onChange={e =>
                  setEditingTask({ ...editingTask, titulo: e.target.value })
                }
              />

              <textarea
                value={editingTask.descricao ?? ''}
                onChange={e =>
                  setEditingTask({ ...editingTask, descricao: e.target.value })
                }
              />

              <input
                type="date"
                value={editingTask.prazoFinal}
                onChange={e =>
                  setEditingTask({
                    ...editingTask,
                    prazoFinal: e.target.value
                  })
                }
              />

              {/* ✅ CONCLUÍDO FUNCIONAL */}
              <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <input
                  type="checkbox"
                  checked={editingTask.concluido}
                  onChange={e =>
                    setEditingTask({
                      ...editingTask,
                      concluido: e.target.checked
                    })
                  }
                />
                {editingTask.concluido ? 'Concluída' : 'Pendente'}
              </label>

              <button onClick={handleSaveEdit}>Salvar</button>
            </>
          ) : (
            <>
              <strong>{task.titulo}</strong>

              <p>{task.descricao}</p>

              <p>
                {new Date(task.prazoFinal).toLocaleDateString('pt-BR')}
                {' • '}
                {task.concluido ? 'Concluída' : 'Pendente'}
              </p>

              <button
                className="edit"
                onClick={() => setEditingTask(task)}
              >
                Editar
              </button>

              <button
                className="delete"
                onClick={() => deleteTask(task.id)}
              >
                Excluir
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  )
}
