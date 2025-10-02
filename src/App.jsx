import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import Dashboard from './components/Dashboard'
import VitrineProfissionais from './components/VitrineProfissionais'
import GestaoFinanceira from './components/GestaoFinanceira'
import {
  Building2,
  Users,
  Store,
  HardHat,
  Brain,
  FileText,
  Calculator,
  MessageSquare,
  CheckCircle,
  Clock,
  Upload,
  Search,
  Settings,
  BarChart3,
  Star,
  MapPin,
  Phone,
  Mail,
  Award,
  Calendar,
  DollarSign,
  TrendingUp,
  Home,
  Briefcase,
  UserCheck,
  Filter,
  Send,
  Eye,
  Plus,
  Edit,
  Trash2
} from 'lucide-react'
import './App.css'

const API_BASE_URL = 'https://j6h5i7cgdge5.manus.space/api';

// Mock data para imóveis/obras
const mockProperties = [
  {
    id: '1',
    titulo: 'Residencial Vista Verde',
    tipo: 'Apartamento',
    status: 'Em Construção',
    progresso: 75,
    previsao_entrega: '2024-06-15',
    preco: 450000,
    area: 85,
    quartos: 3,
    banheiros: 2,
    vagas: 1,
    endereco: 'Rua das Flores, 123 - Vila Madalena, SP',
    construtora: 'Construtora ABC',
    arquiteto: 'Maria Santos',
    engenheiro: 'Pedro Lima',
    corretores: ['Roberto Silva', 'Fernanda Costa'],
    imagens: ['/api/placeholder/400/300'],
    descricao: 'Apartamento moderno com acabamento de primeira qualidade.'
  },
  {
    id: '2',
    titulo: 'Casa Térrea Jardim Paulista',
    tipo: 'Casa',
    status: 'Concluído',
    progresso: 100,
    previsao_entrega: '2024-01-20',
    preco: 850000,
    area: 180,
    quartos: 4,
    banheiros: 3,
    vagas: 2,
    endereco: 'Alameda Santos, 456 - Jardim Paulista, SP',
    construtora: 'Construtora XYZ',
    arquiteto: 'João Arquiteto',
    engenheiro: 'Ana Engenheira',
    corretores: ['Carlos Corretor', 'Lucia Vendas'],
    imagens: ['/api/placeholder/400/300'],
    descricao: 'Casa térrea com jardim amplo e design contemporâneo.'
  }
];

function App() {
  const [activeModule, setActiveModule] = useState('dashboard')
  const [userType, setUserType] = useState('Profissional')
  const [projects, setProjects] = useState([])
  const [quotes, setQuotes] = useState([])
  const [newProjectName, setNewProjectName] = useState('')
  const [newProjectClient, setNewProjectClient] = useState('')
  const [newProjectDescription, setNewProjectDescription] = useState('')
  const [selectedProjectId, setSelectedProjectId] = useState('')
  const [iaAnalysisResult, setIaAnalysisResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  // Estados para Vitrine de Imóveis
  const [properties, setProperties] = useState(mockProperties)
  const [selectedProperty, setSelectedProperty] = useState(null)

  useEffect(() => {
    fetchProjects()
    fetchQuotes()
  }, [])

  const fetchProjects = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/projetos`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setProjects(data)
    } catch (e) {
      setError(`Falha ao carregar projetos: ${e.message}`)
      console.error("Erro ao carregar projetos:", e)
    } finally {
      setLoading(false)
    }
  }

  const fetchQuotes = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/orcamentos`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setQuotes(data)
    } catch (e) {
      setError(`Falha ao carregar orçamentos: ${e.message}`)
      console.error("Erro ao carregar orçamentos:", e)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateProject = async () => {
    setLoading(true)
    setError(null)
    try {
      const profissionalId = '823d3f6a-29e0-4a8d-8269-8d8bc4f47e39'
      const clienteId = '3a269b22-96e4-40cd-9cff-0f0f983c09d7'

      const response = await fetch(`${API_BASE_URL}/projetos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome_projeto: newProjectName,
          descricao: newProjectDescription,
          profissional_id: profissionalId,
          cliente_id: clienteId,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.erro || `HTTP error! status: ${response.status}`)
      }

      const newProject = await response.json()
      setProjects([...projects, newProject])
      setNewProjectName('')
      setNewProjectClient('')
      setNewProjectDescription('')
      alert('Projeto criado com sucesso!')
      fetchProjects()
    } catch (e) {
      setError(`Falha ao criar projeto: ${e.message}`)
      console.error("Erro ao criar projeto:", e)
    } finally {
      setLoading(false)
    }
  }

  const handleAnalyzeProjectWithIA = async (projectId, projectName, projectDescription) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/ia/analisar-projeto`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projeto_id: projectId,
          nome_projeto: projectName,
          descricao: projectDescription,
          substituir_materiais: true,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.erro || `HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      setIaAnalysisResult(result)
      alert('Análise de IA concluída com sucesso!')
      fetchProjects()
    } catch (e) {
      setError(`Falha ao analisar projeto com IA: ${e.message}`)
      console.error("Erro ao analisar projeto com IA:", e)
    } finally {
      setLoading(false)
    }
  }

  const handleRequestQuote = async (projectId) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/orcamentos/solicitar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projeto_id: projectId,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.erro || `HTTP error! status: ${response.status}`)
      }

      alert('Orçamento solicitado com sucesso!')
      fetchQuotes()
    } catch (e) {
      setError(`Falha ao solicitar orçamento: ${e.message}`)
      console.error("Erro ao solicitar orçamento:", e)
    } finally {
      setLoading(false)
    }
  }

  const handleAcceptQuote = async (quoteId) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/orcamentos/${quoteId}/aceitar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.erro || `HTTP error! status: ${response.status}`)
      }

      alert('Orçamento aceito com sucesso!')
      fetchQuotes()
    } catch (e) {
      setError(`Falha ao aceitar orçamento: ${e.message}`)
      console.error("Erro ao aceitar orçamento:", e)
    } finally {
      setLoading(false)
    }
  }

  const userModules = {
    Profissional: [
      { id: 'dashboard', name: 'Dashboard', icon: <BarChart3 className="w-4 h-4" /> },
      { id: 'projetos', name: 'Projetos', icon: <FileText className="w-4 h-4" /> },
      { id: 'orcamentos', name: 'Orçamentos', icon: <Calculator className="w-4 h-4" /> },
      { id: 'obras', name: 'Obras', icon: <HardHat className="w-4 h-4" /> },
      { id: 'vitrine-profissionais', name: 'Vitrine de Profissionais', icon: <Users className="w-4 h-4" /> },
      { id: 'financeiro', name: 'Financeiro', icon: <DollarSign className="w-4 h-4" /> }
    ],
    Loja: [
      { id: 'dashboard', name: 'Dashboard', icon: <BarChart3 className="w-4 h-4" /> },
      { id: 'vendas', name: 'Vendas', icon: <Store className="w-4 h-4" /> },
      { id: 'orcamentos', name: 'Orçamentos', icon: <Calculator className="w-4 h-4" /> },
      { id: 'clientes', name: 'Clientes', icon: <Users className="w-4 h-4" /> },
      { id: 'estoque', name: 'Estoque', icon: <Briefcase className="w-4 h-4" /> },
      { id: 'financeiro', name: 'Financeiro', icon: <DollarSign className="w-4 h-4" /> }
    ],
    Cliente: [
      { id: 'dashboard', name: 'Dashboard', icon: <BarChart3 className="w-4 h-4" /> },
      { id: 'projetos', name: 'Meus Projetos', icon: <FileText className="w-4 h-4" /> },
      { id: 'vitrine-profissionais', name: 'Profissionais', icon: <Users className="w-4 h-4" /> },
      { id: 'vitrine-imoveis', name: 'Imóveis', icon: <Home className="w-4 h-4" /> }
    ],
    Construtora: [
      { id: 'dashboard', name: 'Dashboard', icon: <BarChart3 className="w-4 h-4" /> },
      { id: 'projetos', name: 'Projetos', icon: <FileText className="w-4 h-4" /> },
      { id: 'obras', name: 'Obras', icon: <HardHat className="w-4 h-4" /> },
      { id: 'vitrine-profissionais', name: 'Profissionais', icon: <Users className="w-4 h-4" /> },
      { id: 'vitrine-imoveis', name: 'Imóveis', icon: <Home className="w-4 h-4" /> },
      { id: 'financeiro', name: 'Financeiro', icon: <DollarSign className="w-4 h-4" /> }
    ]
  }

  const renderProjects = () => (
    <div className="space-y-6">
      {loading && <div className="text-center text-blue-500">Carregando...</div>}
      {error && <div className="text-center text-red-500">Erro: {error}</div>}
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Plus className="w-5 h-5 mr-2" />
            Novo Projeto
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="projectName">Nome do Projeto</Label>
              <Input
                id="projectName"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                placeholder="Digite o nome do projeto"
              />
            </div>
            <div>
              <Label htmlFor="projectClient">Cliente</Label>
              <Input
                id="projectClient"
                value={newProjectClient}
                onChange={(e) => setNewProjectClient(e.target.value)}
                placeholder="Nome do cliente"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="projectDescription">Descrição</Label>
            <Textarea
              id="projectDescription"
              value={newProjectDescription}
              onChange={(e) => setNewProjectDescription(e.target.value)}
              placeholder="Descreva o projeto..."
              rows={3}
            />
          </div>
          <Button 
            onClick={handleCreateProject} 
            disabled={loading || !newProjectName || !newProjectDescription}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Criar Projeto
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">{project.nome_projeto}</CardTitle>
              <CardDescription>{project.descricao}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <Badge variant="outline">
                  {project.status || 'Em Andamento'}
                </Badge>
                <span className="text-sm text-gray-500">
                  {new Date(project.data_criacao).toLocaleDateString('pt-BR')}
                </span>
              </div>
              
              {project.materiais && project.materiais.length > 0 && (
                <div>
                  <h4 className="font-medium text-sm mb-2">Materiais Analisados:</h4>
                  <div className="space-y-1">
                    {project.materiais.slice(0, 3).map((material, index) => (
                      <div key={index} className="text-xs bg-gray-50 p-2 rounded">
                        {material.nome} - {material.quantidade} {material.unidade}
                      </div>
                    ))}
                    {project.materiais.length > 3 && (
                      <div className="text-xs text-gray-500">
                        +{project.materiais.length - 3} materiais
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleAnalyzeProjectWithIA(project.id, project.nome_projeto, project.descricao)}
                  disabled={loading}
                >
                  <Brain className="w-4 h-4 mr-1" />
                  Analisar IA
                </Button>
                <Button
                  size="sm"
                  onClick={() => handleRequestQuote(project.id)}
                  disabled={loading}
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                >
                  <Calculator className="w-4 h-4 mr-1" />
                  Orçamento
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const renderQuotes = () => (
    <div className="space-y-6">
      {loading && <div className="text-center text-blue-500">Carregando...</div>}
      {error && <div className="text-center text-red-500">Erro: {error}</div>}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quotes.map((quote) => (
          <Card key={quote.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">Orçamento #{quote.id.slice(0, 8)}</CardTitle>
              <CardDescription>Projeto: {quote.projeto_nome}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <Badge 
                  variant={quote.status === 'Aceito' ? 'default' : 'secondary'}
                  className={quote.status === 'Aceito' ? 'bg-green-100 text-green-800' : ''}
                >
                  {quote.status}
                </Badge>
                <span className="text-sm text-gray-500">
                  {new Date(quote.data_solicitacao).toLocaleDateString('pt-BR')}
                </span>
              </div>
              
              {quote.valor_total && (
                <div className="text-lg font-bold text-green-600">
                  R$ {quote.valor_total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </div>
              )}
              
              {quote.status === 'Respondido' && (
                <Button
                  size="sm"
                  onClick={() => handleAcceptQuote(quote.id)}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                >
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Aceitar Orçamento
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const renderWorks = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Obras em Andamento</CardTitle>
          <CardDescription>Acompanhe o progresso das suas obras</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'Casa Silva', progress: 75, status: 'Em Andamento', team: 8 },
              { name: 'Edifício Central', progress: 45, status: 'Em Andamento', team: 15 },
              { name: 'Reforma Apartamento', progress: 90, status: 'Finalizando', team: 4 }
            ].map((work, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">{work.name}</h3>
                  <Badge variant={work.status === 'Finalizando' ? 'default' : 'secondary'}>
                    {work.status}
                  </Badge>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full" 
                    style={{ width: `${work.progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{work.progress}% concluído</span>
                  <span>{work.team} profissionais</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderVitrineImoveis = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Vitrine de Imóveis</h2>
          <p className="text-gray-600">Encontre o imóvel ideal para você</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Plus className="h-4 w-4 mr-2" />
          Anunciar Imóvel
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="h-5 w-5 mr-2" />
            Filtros
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Select defaultValue="todos">
              <SelectTrigger>
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos os tipos</SelectItem>
                <SelectItem value="apartamento">Apartamento</SelectItem>
                <SelectItem value="casa">Casa</SelectItem>
                <SelectItem value="comercial">Comercial</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="todos">
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos os status</SelectItem>
                <SelectItem value="concluido">Concluído</SelectItem>
                <SelectItem value="construcao">Em Construção</SelectItem>
                <SelectItem value="lancamento">Lançamento</SelectItem>
              </SelectContent>
            </Select>
            <Input placeholder="Localização..." />
            <Input placeholder="Preço máximo..." />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <Card key={property.id} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="relative">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-t-lg flex items-center justify-center">
                <Building2 className="h-16 w-16 text-white opacity-50" />
              </div>
              <Badge 
                className={`absolute top-2 right-2 ${
                  property.status === 'Concluído' ? 'bg-green-100 text-green-800' : 
                  property.status === 'Em Construção' ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-blue-100 text-blue-800'
                }`}
              >
                {property.status}
              </Badge>
            </div>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{property.titulo}</h3>
                  <p className="text-sm text-gray-600">{property.endereco}</p>
                </div>

                <div className="flex justify-between items-center">
                  <div className="text-2xl font-bold text-green-600">
                    R$ {property.preco.toLocaleString('pt-BR')}
                  </div>
                  <Badge variant="outline">{property.tipo}</Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                  <div className="text-center">
                    <div className="font-semibold">{property.area}m²</div>
                    <div>Área</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">{property.quartos}</div>
                    <div>Quartos</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">{property.vagas}</div>
                    <div>Vagas</div>
                  </div>
                </div>

                {property.status === 'Em Construção' && (
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Progresso da obra</span>
                      <span>{property.progresso}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full" 
                        style={{ width: `${property.progresso}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Previsão: {new Date(property.previsao_entrega).toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="font-medium">Construtora:</span> {property.construtora}
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Arquiteto:</span> {property.arquiteto}
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Corretores:</span> {property.corretores.join(', ')}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button variant="outline" className="flex-1">
                    <Eye className="h-4 w-4 mr-2" />
                    Ver Detalhes
                  </Button>
                  <Button className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                    <Phone className="h-4 w-4 mr-2" />
                    Contatar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const renderContent = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard userType={userType} />
      case 'projetos':
        return renderProjects()
      case 'orcamentos':
        return renderQuotes()
      case 'obras':
        return renderWorks()
      case 'vitrine-profissionais':
        return <VitrineProfissionais />
      case 'vitrine-imoveis':
        return renderVitrineImoveis()
      case 'financeiro':
        return <GestaoFinanceira userType={userType} />
      default:
        return <Dashboard userType={userType} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Building2 className="h-8 w-8 text-blue-600" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  ConstroiVerse
                </h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Select value={userType} onValueChange={setUserType}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Profissional">Profissional</SelectItem>
                  <SelectItem value="Loja">Loja</SelectItem>
                  <SelectItem value="Cliente">Cliente</SelectItem>
                  <SelectItem value="Construtora">Construtora</SelectItem>
                </SelectContent>
              </Select>
              
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <Card className="sticky top-8">
              <CardContent className="p-4">
                <nav className="space-y-2">
                  {userModules[userType]?.map((module) => (
                    <Button
                      key={module.id}
                      variant={activeModule === module.id ? "default" : "ghost"}
                      className={`w-full justify-start ${
                        activeModule === module.id 
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' 
                          : 'hover:bg-gray-100'
                      }`}
                      onClick={() => setActiveModule(module.id)}
                    >
                      {module.icon}
                      <span className="ml-2">{module.name}</span>
                    </Button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
