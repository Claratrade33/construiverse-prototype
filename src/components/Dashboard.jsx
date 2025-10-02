import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Area, AreaChart
} from 'recharts';
import { 
  TrendingUp, TrendingDown, Users, Building2, Hammer, 
  DollarSign, Calendar, AlertCircle, CheckCircle, Clock
} from 'lucide-react';

const Dashboard = ({ userType }) => {
  // Dados simulados para gráficos
  const monthlyData = [
    { month: 'Jan', projetos: 12, orcamentos: 18, receita: 45000 },
    { month: 'Fev', projetos: 15, orcamentos: 22, receita: 52000 },
    { month: 'Mar', projetos: 18, orcamentos: 28, receita: 61000 },
    { month: 'Abr', projetos: 22, orcamentos: 35, receita: 73000 },
    { month: 'Mai', projetos: 25, orcamentos: 42, receita: 85000 },
    { month: 'Jun', projetos: 28, orcamentos: 48, receita: 92000 }
  ];

  const statusData = [
    { name: 'Concluídos', value: 65, color: '#10b981' },
    { name: 'Em Andamento', value: 25, color: '#f59e0b' },
    { name: 'Pendentes', value: 10, color: '#ef4444' }
  ];

  const weeklyActivity = [
    { day: 'Seg', atividade: 85 },
    { day: 'Ter', atividade: 92 },
    { day: 'Qua', atividade: 78 },
    { day: 'Qui', atividade: 95 },
    { day: 'Sex', atividade: 88 },
    { day: 'Sáb', atividade: 45 },
    { day: 'Dom', atividade: 32 }
  ];

  const getMetricsForUserType = () => {
    switch (userType) {
      case 'Profissional':
        return [
          { title: 'Projetos Ativos', value: '12', change: '+15%', icon: Building2, color: 'text-blue-600' },
          { title: 'Orçamentos Pendentes', value: '8', change: '+8%', icon: DollarSign, color: 'text-green-600' },
          { title: 'Obras em Andamento', value: '5', change: '+25%', icon: Hammer, color: 'text-orange-600' },
          { title: 'Avaliação Média', value: '4.8', change: '+0.2', icon: TrendingUp, color: 'text-purple-600' }
        ];
      case 'Loja':
        return [
          { title: 'Vendas do Mês', value: 'R$ 85.2k', change: '+12%', icon: DollarSign, color: 'text-green-600' },
          { title: 'Orçamentos Enviados', value: '24', change: '+18%', icon: Building2, color: 'text-blue-600' },
          { title: 'Clientes Ativos', value: '156', change: '+7%', icon: Users, color: 'text-purple-600' },
          { title: 'Estoque Baixo', value: '3', change: '-2', icon: AlertCircle, color: 'text-red-600' }
        ];
      case 'Cliente':
        return [
          { title: 'Projetos Ativos', value: '2', change: '+1', icon: Building2, color: 'text-blue-600' },
          { title: 'Profissionais Contratados', value: '8', change: '+3', icon: Users, color: 'text-purple-600' },
          { title: 'Orçamentos Recebidos', value: '15', change: '+5', icon: DollarSign, color: 'text-green-600' },
          { title: 'Obras Concluídas', value: '1', change: '+1', icon: CheckCircle, color: 'text-green-600' }
        ];
      case 'Construtora':
        return [
          { title: 'Obras Ativas', value: '18', change: '+22%', icon: Building2, color: 'text-blue-600' },
          { title: 'Profissionais Ativos', value: '145', change: '+8%', icon: Users, color: 'text-purple-600' },
          { title: 'Receita Mensal', value: 'R$ 2.1M', change: '+15%', icon: DollarSign, color: 'text-green-600' },
          { title: 'Imóveis à Venda', value: '32', change: '+12%', icon: Hammer, color: 'text-orange-600' }
        ];
      default:
        return [];
    }
  };

  const getRecentActivities = () => {
    switch (userType) {
      case 'Profissional':
        return [
          { title: 'Projeto Casa Silva aprovado', time: '2h atrás', status: 'success' },
          { title: 'Orçamento Edifício Central enviado', time: '4h atrás', status: 'pending' },
          { title: 'Obra Residencial Vista Verde iniciada', time: '1 dia atrás', status: 'info' },
          { title: 'Avaliação 5 estrelas recebida', time: '2 dias atrás', status: 'success' }
        ];
      case 'Loja':
        return [
          { title: 'Venda de R$ 12.500 realizada', time: '1h atrás', status: 'success' },
          { title: 'Estoque de cimento baixo', time: '3h atrás', status: 'warning' },
          { title: 'Novo cliente cadastrado', time: '5h atrás', status: 'info' },
          { title: 'Orçamento para Construtora ABC enviado', time: '1 dia atrás', status: 'pending' }
        ];
      case 'Cliente':
        return [
          { title: 'Orçamento de pintura recebido', time: '30min atrás', status: 'info' },
          { title: 'Profissional João Silva contratado', time: '2h atrás', status: 'success' },
          { title: 'Projeto arquitetônico aprovado', time: '1 dia atrás', status: 'success' },
          { title: 'Visita técnica agendada', time: '2 dias atrás', status: 'pending' }
        ];
      case 'Construtora':
        return [
          { title: 'Obra Residencial Park iniciada', time: '1h atrás', status: 'info' },
          { title: '15 profissionais contratados', time: '3h atrás', status: 'success' },
          { title: 'Lançamento Vista Mar confirmado', time: '6h atrás', status: 'success' },
          { title: 'Corretor Maria Silva cadastrada', time: '1 dia atrás', status: 'info' }
        ];
      default:
        return [];
    }
  };

  const metrics = getMetricsForUserType();
  const activities = getRecentActivities();

  return (
    <div className="space-y-6">
      {/* Métricas Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {metric.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${metric.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <div className="flex items-center text-xs text-gray-600 mt-1">
                  {metric.change.startsWith('+') ? (
                    <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                  )}
                  <span className={metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                    {metric.change}
                  </span>
                  <span className="ml-1">vs mês anterior</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Barras - Evolução Mensal */}
        <Card>
          <CardHeader>
            <CardTitle>Evolução Mensal</CardTitle>
            <CardDescription>Projetos e orçamentos nos últimos 6 meses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="projetos" fill="#3b82f6" name="Projetos" />
                <Bar dataKey="orcamentos" fill="#10b981" name="Orçamentos" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Gráfico de Pizza - Status dos Projetos */}
        <Card>
          <CardHeader>
            <CardTitle>Status dos Projetos</CardTitle>
            <CardDescription>Distribuição atual dos projetos</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center space-x-4 mt-4">
              {statusData.map((item, index) => (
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
      </div>

      {/* Gráfico de Área - Receita */}
      <Card>
        <CardHeader>
          <CardTitle>Receita Mensal</CardTitle>
          <CardDescription>Evolução da receita nos últimos 6 meses</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`R$ ${value.toLocaleString()}`, 'Receita']} />
              <Area 
                type="monotone" 
                dataKey="receita" 
                stroke="#8b5cf6" 
                fill="url(#colorReceita)" 
              />
              <defs>
                <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Atividades Recentes e Atividade Semanal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Atividades Recentes */}
        <Card>
          <CardHeader>
            <CardTitle>Atividades Recentes</CardTitle>
            <CardDescription>Últimas atualizações da sua conta</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === 'success' ? 'bg-green-500' :
                    activity.status === 'warning' ? 'bg-yellow-500' :
                    activity.status === 'pending' ? 'bg-blue-500' : 'bg-gray-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Atividade Semanal */}
        <Card>
          <CardHeader>
            <CardTitle>Atividade Semanal</CardTitle>
            <CardDescription>Nível de atividade nos últimos 7 dias</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="atividade" 
                  stroke="#f59e0b" 
                  strokeWidth={3}
                  dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Metas e Progresso */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Meta Mensal - Projetos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>28 / 35 projetos</span>
                <span>80%</span>
              </div>
              <Progress value={80} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Meta Mensal - Receita</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>R$ 92k / R$ 100k</span>
                <span>92%</span>
              </div>
              <Progress value={92} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Satisfação do Cliente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>4.8 / 5.0 estrelas</span>
                <span>96%</span>
              </div>
              <Progress value={96} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
