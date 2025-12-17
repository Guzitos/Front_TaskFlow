export interface Task {
  id: number
  titulo: string
  descricao?: string
  prazoFinal: string
  concluida: boolean
}

export interface CreateTaskInput {
  titulo: string
  descricao?: string
  prazoFinal: string
}
