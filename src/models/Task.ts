export interface Task {
    id: string;
    descricao: string;
    data: string;
    status: 'completed' | 'in_progress';
}

// const tarefa: Task ={
//     id: '1',
//     descricao: 'Estudar TypeScript',
//     data: '2024-06-15',
//     status: 'in_progress'
// }