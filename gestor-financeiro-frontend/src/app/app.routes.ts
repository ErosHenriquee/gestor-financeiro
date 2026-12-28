import { Routes } from '@angular/router';
import { CadastrarMovimentacao } from './cadastrar-movimentacao/cadastrar-movimentacao';
import { ListaMovimentacoes } from './lista-movimentacoes/lista-movimentacoes';

// Cada rota liga um endereço (path) a um componente
export const routes: Routes = [
  // Ao abrir o site (endereço vazio), vai direto para a lista
  { path: '', redirectTo: 'lista', pathMatch: 'full' },

  // http://localhost:4200/cadastrar -> mostra o formulário
  { path: 'cadastrar', component: CadastrarMovimentacao },

  // http://localhost:4200/lista -> mostra a lista
  { path: 'lista', component: ListaMovimentacoes }
];