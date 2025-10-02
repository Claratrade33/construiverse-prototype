import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Area, AreaChart
} from 'recharts';
import { 
  TrendingUp, TrendingDown, DollarSign, Plus, Download, 
  Calendar, Filter, CreditCard, Wallet, PiggyBank,
  ArrowUpRight, ArrowDownRight, Receipt, FileText
} from 'lucide-react';

const GestaoFinanceira = ({ userType }) => {
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [transactionData, setTransactionData] = useState({
    type: 'receita',
    category: '',
    amount: '',
    description: '',
    date: '',
    project: '',
    paymentMethod: ''
  });

  // Dados simulados
  const resumoFinanceiro = {
    receitasMes: 15240.00,
    despesasMes: 8750.00,
    saldoAtual: 6490.00,
    crescimentoReceitas: 8,
    crescimentoDespesas: -3,
    crescimentoSaldo: 12
  };

  const transacoesRecentes = [
    {
      id: 1,
      tipo: 'receita',
      descricao: 'Projeto Casa Silva',
      categoria: 'Serviço',
      valor: 5000.00,
      data: '2024-10-01',
      projeto: 'Casa Silva',
      status: 'Confirmado'
    },
    {
      id: 2,
      tipo: 'receita',
      descricao: 'Consultoria Arquitetônica',
      categoria: 'Consultoria',
      valor: 2500.00,
      data: '2024-09-28',
      projeto: 'Edifício Central',
      status: 'Confirmado'
    },
    {
      id: 3,
      tipo: 'receita',
      descricao: 'Reforma Apartamento',
      categoria: 'Serviço',
      valor: 7740.00,
      data: '2024-09-25',
      projeto: 'Apt. Vila Madalena',
      status: 'Confirmado'
    },
    {
      id: 4,
      tipo: 'despesa',
      descricao: 'Materiais de Construção',
      categoria: 'Material',
      valor: -3200.00,
      data: '2024-10-02',
      projeto: 'Casa Silva',
      status: 'Pago'
    },
    {
      id: 5,
      tipo: 'despesa',
      descricao: 'Combustível',
      categoria: 'Transporte',
      valor: -450.00,
      data: '2024-10-01',
      projeto: 'Geral',
      status: 'Pago'
    },
    {
      id: 6,
      tipo: 'despesa',
      descricao: 'Ferramentas',
      categoria: 'Equipamento',
      valor: -1100.00,
      data: '2024-09-30',
      projeto: 'Geral',
      status: 'Pago'
    }
  ];

  const dadosGraficos = {
    mensal: [
      { mes: 'Jan', receitas: 12000, despesas: 7000, lucro: 5000 },
      { mes: 'Fev', receitas: 14500, despesas: 8200, lucro: 6300 },
      { mes: 'Mar', receitas: 16800, despesas: 9100, lucro: 7700 },
      { mes: 'Abr', receitas: 18200, despesas: 8900, lucro: 9300 },
      { mes: 'Mai', receitas: 19500, despesas: 9800, lucro: 9700 },
      { mes: 'Jun', receitas: 15240, despesas: 8750, lucro: 6490 }
    ],
    categorias: [
      { name: 'Serviços', value: 65, color: '#10b981' },
      { name: 'Materiais', value: 25, color: '#f59e0b' },
      { name: 'Equipamentos', value: 10, color: '#ef4444' }
    ],
    fluxoCaixa: [
      { dia: '01', entrada: 5000, saida: 1200, saldo: 3800 },
      { dia: '05', entrada: 2500, saida: 800, saldo: 5500 },
      { dia: '10', entrada: 0, saida: 1500, saldo: 4000 },
      { dia: '15', entrada: 7740, saida: 2200, saldo: 9540 },
      { dia: '20', entrada: 1200, saida: 900, saldo: 9840 },
      { dia: '25', entrada: 0, saida: 1800, saldo: 8040 },
      { dia: '30', entrada: 3200, saida: 1100, saldo: 10140 }
    ]
  };

  const handleNewTransaction = () => {
    console.log('Nova transação:', transactionData);
    setIsTransactionModalOpen(false);
    setTransactionData({
      type: 'receita',
      category: '',
      amount: '',
      description: '',
      date: '',
      project: '',
      paymentMethod: ''
    });
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(Math.abs(value));
  };

  const getTransactionIcon = (tipo) => {
    return tipo === 'receita' ? 
      <ArrowUpRight className="h-4 w-4 text-green-600" /> : 
      <ArrowDownRight className="h-4 w-4 text-red-600" />;
  };

  const getCategoryColor = (categoria) => {
    const colors = {
      'Serviço': 'bg-blue-100 text-blue-800',
      'Consultoria': 'bg-purple-100 text-purple-800',
      'Material': 'bg-orange-100 text-orange-800',
      'Transporte': 'bg-yellow-100 text-yellow-800',
      'Equipamento': 'bg-gray-100 text-gray-800'
    };
    return colors[categoria] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestão Financeira</h2>
          <p className="text-gray-600">Controle completo das suas finanças</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Dialog open={isTransactionModalOpen} onOpenChange={setIsTransactionModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Nova Transação
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Nova Transação</DialogTitle>
                <DialogDescription>
                  Registre uma nova receita ou despesa
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Tipo</Label>
                    <Select value={transactionData.type} onValueChange={(value) => setTransactionData({...transactionData, type: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="receita">Receita</SelectItem>
                        <SelectItem value="despesa">Despesa</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Categoria</Label>
                    <Select value={transactionData.category} onValueChange={(value) => setTransactionData({...transactionData, category: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        {transactionData.type === 'receita' ? (
                          <>
                            <SelectItem value="Serviço">Serviço</SelectItem>
                            <SelectItem value="Consultoria">Consultoria</SelectItem>
                            <SelectItem value="Produto">Produto</SelectItem>
                          </>
                        ) : (
                          <>
                            <SelectItem value="Material">Material</SelectItem>
                            <SelectItem value="Transporte">Transporte</SelectItem>
                            <SelectItem value="Equipamento">Equipamento</SelectItem>
                            <SelectItem value="Pessoal">Pessoal</SelectItem>
                          </>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Valor</Label>
                  <Input
                    type="number"
                    placeholder="0,00"
                    value={transactionData.amount}
                    onChange={(e) => setTransactionData({...transactionData, amount: e.target.value})}
                  />
                </div>
                <div>
                  <Label>Descrição</Label>
                  <Input
                    placeholder="Descrição da transação"
                    value={transactionData.description}
                    onChange={(e) => setTransactionData({...transactionData, description: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Data</Label>
                    <Input
                      type="date"
                      value={transactionData.date}
                      onChange={(e) => setTransactionData({...transactionData, date: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Projeto</Label>
                    <Input
                      placeholder="Nome do projeto"
                      value={transactionData.project}
                      onChange={(e) => setTransactionData({...transactionData, project: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <Label>Forma de Pagamento</Label>
                  <Select value={transactionData.paymentMethod} onValueChange={(value) => setTransactionData({...transactionData, paymentMethod: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dinheiro">Dinheiro</SelectItem>
                      <SelectItem value="pix">PIX</SelectItem>
                      <SelectItem value="cartao">Cartão</SelectItem>
                      <SelectItem value="transferencia">Transferência</SelectItem>
                      <SelectItem value="boleto">Boleto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsTransactionModalOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={handleNewTransaction} className="bg-gradient-to-r from-green-600 to-blue-600">
                    Salvar
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Cards de Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Receitas do Mês
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(resumoFinanceiro.receitasMes)}
            </div>
            <div className="flex items-center text-xs text-gray-600 mt-1">
              <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
              <span className="text-green-600">+{resumoFinanceiro.crescimentoReceitas}%</span>
              <span className="ml-1">em relação ao mês anterior</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Despesas do Mês
            </CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatCurrency(resumoFinanceiro.despesasMes)}
            </div>
            <div className="flex items-center text-xs text-gray-600 mt-1">
              <TrendingDown className="h-3 w-3 text-green-500 mr-1" />
              <span className="text-green-600">{resumoFinanceiro.crescimentoDespesas}%</span>
              <span className="ml-1">em relação ao mês anterior</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Saldo Atual
            </CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {formatCurrency(resumoFinanceiro.saldoAtual)}
            </div>
            <div className="flex items-center text-xs text-gray-600 mt-1">
              <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
              <span className="text-green-600">+{resumoFinanceiro.crescimentoSaldo}%</span>
              <span className="ml-1">Disponível em conta</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs de Análises */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="transactions">Transações</TabsTrigger>
          <TabsTrigger value="analytics">Análises</TabsTrigger>
          <TabsTrigger value="reports">Relatórios</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Gráfico de Evolução Mensal */}
          <Card>
            <CardHeader>
              <CardTitle>Evolução Financeira</CardTitle>
              <CardDescription>Receitas, despesas e lucro nos últimos 6 meses</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={dadosGraficos.mensal}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mes" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Area type="monotone" dataKey="receitas" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="despesas" stackId="2" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                  <Line type="monotone" dataKey="lucro" stroke="#3b82f6" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Fluxo de Caixa */}
          <Card>
            <CardHeader>
              <CardTitle>Fluxo de Caixa</CardTitle>
              <CardDescription>Entradas e saídas do mês atual</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={dadosGraficos.fluxoCaixa}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="dia" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Bar dataKey="entrada" fill="#10b981" name="Entradas" />
                  <Bar dataKey="saida" fill="#ef4444" name="Saídas" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          {/* Filtros */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Filtros
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Select defaultValue="all">
                  <SelectTrigger>
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="receita">Receitas</SelectItem>
                    <SelectItem value="despesa">Despesas</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger>
                    <SelectValue placeholder="Categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    <SelectItem value="servico">Serviço</SelectItem>
                    <SelectItem value="material">Material</SelectItem>
                    <SelectItem value="transporte">Transporte</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="month">
                  <SelectTrigger>
                    <SelectValue placeholder="Período" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="week">Esta semana</SelectItem>
                    <SelectItem value="month">Este mês</SelectItem>
                    <SelectItem value="quarter">Este trimestre</SelectItem>
                    <SelectItem value="year">Este ano</SelectItem>
                  </SelectContent>
                </Select>
                <Input placeholder="Buscar transação..." />
              </div>
            </CardContent>
          </Card>

          {/* Lista de Transações */}
          <Card>
            <CardHeader>
              <CardTitle>Transações Recentes</CardTitle>
              <CardDescription>Histórico completo de movimentações</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transacoesRecentes.map((transacao) => (
                  <div key={transacao.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-full ${transacao.tipo === 'receita' ? 'bg-green-100' : 'bg-red-100'}`}>
                        {getTransactionIcon(transacao.tipo)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{transacao.descricao}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Badge variant="outline" className={getCategoryColor(transacao.categoria)}>
                            {transacao.categoria}
                          </Badge>
                          <span>•</span>
                          <span>{transacao.projeto}</span>
                          <span>•</span>
                          <span>{new Date(transacao.data).toLocaleDateString('pt-BR')}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${transacao.tipo === 'receita' ? 'text-green-600' : 'text-red-600'}`}>
                        {transacao.tipo === 'receita' ? '+' : ''}{formatCurrency(transacao.valor)}
                      </p>
                      <Badge variant={transacao.status === 'Confirmado' ? 'default' : 'secondary'} className="text-xs">
                        {transacao.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Distribuição por Categoria */}
            <Card>
              <CardHeader>
                <CardTitle>Receitas por Categoria</CardTitle>
                <CardDescription>Distribuição das receitas por tipo de serviço</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={dadosGraficos.categorias}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {dadosGraficos.categorias.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center space-x-4 mt-4">
                  {dadosGraficos.categorias.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <div 
                        className="w-3 h-3 rounded-full mr-2" 
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-sm text-gray-600">{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Métricas de Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Métricas de Performance</CardTitle>
                <CardDescription>Indicadores financeiros importantes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Margem de Lucro</span>
                  <span className="font-bold text-green-600">42.6%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Ticket Médio</span>
                  <span className="font-bold">R$ 4.250</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Projetos Ativos</span>
                  <span className="font-bold">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Receita por Projeto</span>
                  <span className="font-bold">R$ 1.270</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Crescimento Mensal</span>
                  <span className="font-bold text-green-600">+8.2%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Relatório Mensal</h3>
                    <p className="text-sm text-gray-600">Resumo completo do mês</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <Receipt className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Demonstrativo</h3>
                    <p className="text-sm text-gray-600">DRE simplificado</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <PiggyBank className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Fluxo de Caixa</h3>
                    <p className="text-sm text-gray-600">Projeção 12 meses</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default GestaoFinanceira;
