import { useEffect, useState } from 'react'
import { api } from '../services/api'
import { Task, CreateTaskInput } from '../types/task'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setLoading] = useState(true)

  async function fetchTasks() {
    const res = await api.get('/tarefas')
    setTasks(res.data)
  }

  useEffect(() => {
    fetchTasks().finally(() => setLoading(false))
  }, [])

  async function createTask(input: CreateTaskInput) {
    await api.post('/tarefas', input)
    fetchTasks()
  }

  async function updateTask(id: number, data: Partial<Task>) {
    await api.put(`/tarefas/${id}`, data)
    fetchTasks()
  }

  // ✅ AGORA O CONCLUIR FUNCIONA DE VERDADE
  async function toggleTask(task: Task) {
    await api.put(`/tarefas/${task.id}`, {
      concluida: !task.concluida
    })
    fetchTasks()
  }

  async function deleteTask(id: number) {
    await api.delete(`/tarefas/${id}`)
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return {
    tasks,
    isLoading,
    createTask,
    updateTask,
    toggleTask,
    deleteTask
  }
}
